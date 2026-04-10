#!/usr/bin/env python3
import json
import os
import subprocess
import sys


def run_test(test):
    print(f"Running test: {test['name']}")
    
    # Check assertions
    assertions = test.get("assertions", [])
    all_passed = True
    for assertion in assertions:
        atype = assertion.get("type")
        path = assertion.get("path")
        if atype == "file_exists":
            exists = os.path.exists(path)
            print(f"  Assertion file_exists {path}: {exists}")
            if not exists:
                all_passed = False
        elif atype == "file_not_empty":
            if not os.path.exists(path):
                print(f"  Assertion file_not_empty {path}: False (File missing)")
                all_passed = False
            else:
                size = os.path.getsize(path)
                passed = size > 0
                print(f"  Assertion file_not_empty {path} (size: {size}): {passed}")
                if not passed:
                    all_passed = False
        elif atype == "contains_text":
            if not os.path.exists(path):
                print(f"  Assertion contains_text {path}: False (File missing)")
                all_passed = False
            else:
                text = assertion.get("text")
                with open(path, 'r') as f:
                    content = f.read()
                passed = text in content
                print(f"  Assertion contains_text {path} ('{text}'): {passed}")
                if not passed:
                    all_passed = False
        else:
            print(f"  Unknown assertion type: {atype}")
            all_passed = False

    return all_passed



def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    evals_path = os.path.join(script_dir, "..", "evals.json")
    



    if not os.path.exists(evals_path):
        print(f"Error: evals.json not found at {evals_path}")
        sys.exit(1)

    with open(evals_path, "r") as f:
        tests = json.load(f)

    total = len(tests)
    passed = 0

    for test in tests:
        if run_test(test):
            passed += 1
            print("Test PASSED\n")
        else:
            print("Test FAILED\n")

    print(f"Summary: {passed}/{total} tests passed")
    if passed != total:
        sys.exit(1)


if __name__ == "__main__":
    main()
