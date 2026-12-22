#! /usr/bin/env bash

set -e

make install-deps
npm run typecheck
make test-vitest
make coverage
echo "Ok."
