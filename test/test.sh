#! /usr/bin/env bash

set -e

make install-deps
make test-vitest
make coverage
echo "Ok."
