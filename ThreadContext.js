// Thread states
const ThreadState = {
    READY: 'READY',
    RUNNING: 'RUNNING',
    SLEEPING: 'SLEEPING',
    WAITING: 'WAITING',      // Waiting for child threads (SPAWN_THREADS)
    BLOCKED: 'BLOCKED',      // Waiting for async external function
    COMPLETED: 'COMPLETED',
    ERROR: 'ERROR',
    STOPPED: 'STOPPED'       // ended by another thread: STOP_THREAD / KILL_THREAD (spec v0.39.0)
};

// One thread ended by another (spec v0.39.0), thrown into its generator by the scheduler at a
// stop point. STOP runs the thread function's `onstop` block, KILL does not. Its message does not
// start with "Runtime Error", so no script-error handling takes it for one; the visitor knows it
// by its name.
class ThreadStop extends Error {
    static STOP = 1;
    static KILL = 2;

    constructor(kind) {
        super(kind === ThreadStop.KILL ? 'Thread killed' : 'Thread stopped');
        this.name = 'ThreadStop';
        this.kill = kind === ThreadStop.KILL;
    }
}

class ThreadContext {
    constructor(id, name, generator, globalSnapshot = null, moduleSnapshots = null, currentModule = null) {
        this.id = id;
        this.name = name;
        this.generator = generator;
        this.state = ThreadState.READY;

        // Scope stack - thread-private local variables
        this.scopeStack = [];

        // Global snapshot (read-only for threads, mutable for main)
        this.globalSnapshot = globalSnapshot;
        this.rootGlobalSnapshot = globalSnapshot;
        this.moduleSnapshots = moduleSnapshots || {};
        this.currentModule = currentModule;

        // Sleep tracking
        this.sleepUntil = null;  // timestamp when sleep ends

        // Context flags
        this.inThreadContext = false;
        this.inMonitorContext = false;
        this.inMultiContext = false;

        // Current function context
        this.currentFunctionContext = null;

        // MULTI block result vars
        this.multiResultVars = new Map();

        // The multi setup phases this thread is running, innermost last: each one's list of
        // `thread` statements. Each thread has its own, as in the reference runtime, so two
        // workers can set up blocks of their own at once and a multi inside a setup has its own.
        this.setupSpawns = [];

        // Thread result (set when completed)
        this.result = null;

        // Error (set on ERROR state)
        this.error = null;

        // Parent thread id (for child threads spawned by SPAWN_THREADS)
        this.parentId = null;

        // Child thread tracking
        this.waitingForChildren = null;  // Set of child thread IDs when WAITING

        // Async external function state
        this.asyncResultCache = {};
        this.asyncResolved = false;
        this.asyncResolvedValue = null;
        this.asyncCacheKey = null;
        this.asyncTimeoutMs = 0;
        this.asyncSubmitTime = 0;

        // Monitor-only worker projection. One slot is reused for sequential SHELL calls; no
        // per-command history is retained by the language runtime.
        this.shellObservation = null;
        this.functionName = null;

        // What PROGRESS last gave for this thread (spec v0.45.0); undefined until it has.
        this.progress = undefined;

        // Per-thread source position for debugger callbacks. Keeping it off the Scheduler avoids
        // an async/worker yield inheriting another logical thread's last line.
        this.debugLine = null;
        this.debugSourceId = null;

        // Stopping (spec v0.39.0): the strongest stop asked for, and the one already thrown — a
        // STOP is thrown once and the `onstop` block runs; a KILL after it ends the block.
        this.stopRequest = 0;
        this.stopHandled = 0;
        this.stopValue = undefined;   // what its `onstop` block returned
        this.stopMessage = undefined; // who asked for its stop, for the name its `onstop` block gives it
    }

    pendingStop() {
        return this.stopRequest > this.stopHandled ? this.stopRequest : 0;
    }

    isEnded() {
        return this.state === ThreadState.COMPLETED || this.state === ThreadState.ERROR
            || this.state === ThreadState.STOPPED;
    }

    // --- Scope management ---

    pushScope(scope = {}) {
        this.scopeStack.push(scope);
    }

    popScope() {
        return this.scopeStack.pop();
    }

    getCurrentScope() {
        if (this.scopeStack.length > 0) {
            return this.scopeStack[this.scopeStack.length - 1];
        }
        return null;
    }

    // Look up variable through scope chain then global snapshot
    getVariable(name) {
        // Check scope stack top-down
        for (let i = this.scopeStack.length - 1; i >= 0; i--) {
            if (name in this.scopeStack[i]) {
                return { found: true, value: this.scopeStack[i][name] };
            }
        }

        // Check global snapshot
        if (this.globalSnapshot && name in this.globalSnapshot) {
            return { found: true, value: this.globalSnapshot[name] };
        }

        return { found: false, value: undefined };
    }

    // Set variable in current scope or global snapshot
    setVariable(name, value) {
        if (this.scopeStack.length > 0) {
            this.scopeStack[this.scopeStack.length - 1][name] = value;
        } else if (this.globalSnapshot) {
            this.globalSnapshot[name] = value;
        }
    }

    // Check if we're in a local scope (inside a function)
    isInLocalScope() {
        return this.scopeStack.length > 0;
    }

    // --- State transitions ---

    markRunning() {
        this.state = ThreadState.RUNNING;
    }

    markReady() {
        this.state = ThreadState.READY;
    }

    markSleeping(until) {
        this.state = ThreadState.SLEEPING;
        this.sleepUntil = until;
    }

    markBlocked() {
        this.state = ThreadState.BLOCKED;
    }

    clearAsyncState() {
        this.asyncResolved = false;
        this.asyncResolvedValue = null;
        this.asyncCacheKey = null;
        this.asyncTimeoutMs = 0;
        this.asyncSubmitTime = 0;
    }

    markWaiting(childIds) {
        this.state = ThreadState.WAITING;
        this.waitingForChildren = new Set(childIds);
    }

    markCompleted(result) {
        this.state = ThreadState.COMPLETED;
        this.result = result;
    }

    markError(error) {
        this.state = ThreadState.ERROR;
        this.error = error;
    }

    markStopped(value) {
        this.state = ThreadState.STOPPED;
        this.result = value;
    }

    // Check if a sleeping thread should wake up
    shouldWake(now) {
        return this.state === ThreadState.SLEEPING &&
               this.sleepUntil !== null &&
               now >= this.sleepUntil;
    }

    // Check if a waiting thread's children are all done
    childCompleted(childId) {
        if (this.waitingForChildren) {
            this.waitingForChildren.delete(childId);
            if (this.waitingForChildren.size === 0) {
                this.state = ThreadState.READY;
                this.waitingForChildren = null;
                return true;  // All children done
            }
        }
        return false;
    }
}

export { ThreadContext, ThreadState, ThreadStop };
