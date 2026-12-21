#!/bin/sh
cd "$(dirname "$0")" || exit 1
command -v node >/dev/null || { echo "Node.js LTS kurun https://nodejs.org/"; exit 1; }
exec node kurulum.mjs yayin
