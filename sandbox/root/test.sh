#!/bin/bash
# Validate sandbox image
set -eu

echo "node version: $(node -v)"
echo "npm version: $(npm -v)"
echo "pi version: $(pi -v)"

sudo apt update --error-on=any
