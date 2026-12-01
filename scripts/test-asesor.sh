#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")/.."

BUILD=$(mktemp -d "${TMPDIR:-/tmp}/kivo-test-XXXXXX")

trap 'rm -rf "$BUILD"' EXIT

echo "===== COMPILANDO DOMINIO ASESOR ====="

./node_modules/.bin/tsc \
  --target ES2022 \
  --module commonjs \
  --moduleResolution node \
  --strict \
  --skipLibCheck \
  --esModuleInterop \
  --rootDir src/app/asesor/domain \
  --outDir "$BUILD" \
  src/app/asesor/domain/requisitos/requisitos.engine.ts \
  src/app/asesor/domain/requisitos/requisitos.mock.ts \
  src/app/asesor/domain/expediente/expediente.mock.ts

printf '{"type":"commonjs"}\n' > "$BUILD/package.json"

echo "===== EJECUTANDO TESTS ASESOR ====="

KIVO_TEST_BUILD="$BUILD" \
  node --test \
  tests/asesor/requisitos.test.cjs
