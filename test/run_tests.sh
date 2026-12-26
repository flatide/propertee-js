#!/bin/bash
# ProperTee test runner
# Usage: ./test/run_tests.sh [test_file]
# Runs all test/*.tee files, or a single file if specified.
# Each .tee file has a matching .expected file with expected output.

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
PASS=0
FAIL=0

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
NC='\033[0m'

# Some tests need extra CLI flags. Map test base name to flags.
get_extra_flags() {
    local test_name="$1"
    case "$test_name" in
        34_builtin_properties)
            echo '-p {"width":100,"height":200,"name":"test"}'
            ;;
        84_props_object)
            echo '-p {"a":40,"b":2}'
            ;;
        *)
            echo ""
            ;;
    esac
}

run_test() {
    local pt_file="$1"
    local base="${pt_file%.tee}"
    local expected_file="${base}.expected"
    local test_name="$(basename "$base")"

    if [ ! -f "$expected_file" ]; then
        printf "${YELLOW}SKIP${NC} %s (no .expected file)\n" "$test_name"
        return
    fi

    # Get extra flags for this test
    local extra_flags
    extra_flags=$(get_extra_flags "$test_name")

    # Run the script, capture stdout+stderr merged
    case "$test_name" in
        34_builtin_properties)
            actual=$(node "$PROJECT_DIR/pt.js" -p '{"width":100,"height":200,"name":"test"}' "$pt_file" 2>&1)
            ;;
        84_props_object)
            actual=$(node "$PROJECT_DIR/pt.js" -p '{"a":40,"b":2}' "$pt_file" 2>&1)
            ;;
        41_result_pattern)
            actual=$(node "$SCRIPT_DIR/run_test41.js" 2>&1)
            ;;
        71_async_external)
            actual=$(node "$SCRIPT_DIR/run_test71.js" 2>&1)
            ;;
        73_keyword_ignore)
            actual=$(node "$SCRIPT_DIR/run_test73.js" 2>&1)
            ;;
        74_function_ignore)
            actual=$(node "$SCRIPT_DIR/run_test74.js" 2>&1)
            ;;
        111_thread_ignored_function)
            actual=$(node "$SCRIPT_DIR/run_test111.js" 2>&1)
            ;;
        112_load_reject_dead_branch)
            actual=$(node "$SCRIPT_DIR/run_test112.js" 2>&1)
            ;;
        130_args)
            actual=$(node "$PROJECT_DIR/pt.js" "$pt_file" alpha beta 42 2>&1)
            ;;
        *)
            actual=$(node "$PROJECT_DIR/pt.js" "$pt_file" 2>&1)
            ;;
    esac
    expected=$(cat "$expected_file")

    if [ "$actual" = "$expected" ]; then
        printf "${GREEN}PASS${NC} %s\n" "$test_name"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} %s\n" "$test_name"
        echo "  --- expected ---"
        echo "$expected" | head -20 | sed 's/^/  /'
        echo "  --- actual ---"
        echo "$actual" | head -20 | sed 's/^/  /'
        echo ""
        FAIL=$((FAIL + 1))
    fi
}

# Determine which files to run
if [ -n "$1" ]; then
    run_test "$1"
else
    for pt_file in "$SCRIPT_DIR"/*.tee; do
        [ -f "$pt_file" ] || continue
        run_test "$pt_file"
    done

    # Host-API test (spec v0.13.0): interpreter-dispatched registration names are rejected
    actual=$(node "$SCRIPT_DIR/run_guard_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} dispatch_name_guard (host API)\\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} dispatch_name_guard (host API)\\n"
        echo "$actual" | head -20 | sed "s/^/  /"
        FAIL=$((FAIL + 1))
    fi

    # Host-API tests (no .tee fixture): static validation pass (ProperTee issue #9)
    actual=$(node "$SCRIPT_DIR/run_validate_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} validate_static (host API)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} validate_static (host API)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Host-API test: checkScript (syntax + built-in typo lint) & knownFunctionNames
    actual=$(node "$SCRIPT_DIR/run_check_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} check_script (host API)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} check_script (host API)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Host-API debugger test: workers stop/step with identity; monitors remain excluded.
    actual=$(node "$SCRIPT_DIR/run_debug_worker_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} debug_worker (host API)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} debug_worker (host API)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Host-API import test: load atomicity, imports of modules, circular imports, source identity, scope isolation.
    actual=$(node "$SCRIPT_DIR/run_import_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} import_modules (host API)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} import_modules (host API)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Host-API test (spec v0.37.0): onerror as a host sees it, and external Results
    actual=$(node "$SCRIPT_DIR/run_on_error_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} on_error (host API)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} on_error (host API)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Builtin test (spec v0.25.0): TO_NUMBER's non-ASCII cases, kept out of the ASCII fixtures.
    actual=$(node "$SCRIPT_DIR/run_to_number_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} to_number_text (builtin)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} to_number_text (builtin)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # CLI test: --result-only prints just the run's result as JSON (same rule as the Java CLI).
    actual=$(node "$SCRIPT_DIR/run_result_only_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} result_only (CLI)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} result_only (CLI)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Builtin test (spec v0.26.0): FILE_LINES is a plain-array builtin; its stub raises a runtime error.
    actual=$(node "$SCRIPT_DIR/run_file_lines_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} file_lines (builtin)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} file_lines (builtin)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Builtin test (spec v0.33.0): RANDOM(min, max) can give every integer, the whole range included.
    actual=$(node "$SCRIPT_DIR/run_random_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} random_integers (builtin)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} random_integers (builtin)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Host-API test (spec v0.36.0): a host's Infinity or NaN is refused where it comes in.
    actual=$(node "$SCRIPT_DIR/run_nonfinite_host_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} nonfinite_host (host API)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} nonfinite_host (host API)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Runtime test: member access on a missing key fails as on the Java runtime (own keys only).
    actual=$(node "$SCRIPT_DIR/run_member_access_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} member_access (runtime)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} member_access (runtime)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Runtime test: each thread sets up its own multi blocks (as on the Java runtime).
    actual=$(node "$SCRIPT_DIR/run_multi_setup_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} multi_setup_per_thread (runtime)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} multi_setup_per_thread (runtime)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Runtime test: what fails in a thread statement's call is that thread's (as on the Java runtime).
    actual=$(node "$SCRIPT_DIR/run_thread_call_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} thread_call (runtime)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} thread_call (runtime)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Runtime test: a call of an asynchronous host function inside a statement: made once, waited for in place.
    actual=$(node "$SCRIPT_DIR/run_async_call_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} async_call (runtime)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} async_call (runtime)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Runtime test: names every JavaScript object has are ordinary names (toString, __proto__).
    actual=$(node "$SCRIPT_DIR/run_inherited_names_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} inherited_names (runtime)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} inherited_names (runtime)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Host-API test: a host function gets copies of the script's values.
    actual=$(node "$SCRIPT_DIR/run_host_arguments_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} host_arguments (host API)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} host_arguments (host API)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Host-API test: the script works on copies of the host's properties.
    actual=$(node "$SCRIPT_DIR/run_host_properties_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} host_properties (host API)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} host_properties (host API)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Host-API test: JS null from the host is the script's null, and JS null again for the host.
    actual=$(node "$SCRIPT_DIR/run_host_null_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} host_null (host API)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} host_null (host API)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Host-API test: a host function that throws or rejects with something other than an Error.
    actual=$(node "$SCRIPT_DIR/run_host_failure_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} host_failure (host API)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} host_failure (host API)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi

    # Runtime test: a loop does not keep what its body put into the loop variable.
    actual=$(node "$SCRIPT_DIR/run_loop_memory_test.js" 2>&1)
    if [ "$actual" = "OK" ]; then
        printf "${GREEN}PASS${NC} loop_memory (runtime)\n"
        PASS=$((PASS + 1))
    else
        printf "${RED}FAIL${NC} loop_memory (runtime)\n"
        echo "$actual" | head -20 | sed 's/^/  /'
        FAIL=$((FAIL + 1))
    fi
fi

echo ""
echo "Results: ${PASS} passed, ${FAIL} failed"

if [ $FAIL -gt 0 ]; then
    exit 1
fi
