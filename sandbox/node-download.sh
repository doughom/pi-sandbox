#!/usr/bin/env bash
nodeVersion="26.15.1"

set -eu
apt-get update
apt-get install --yes --no-install-recommends ca-certificates curl gpgv xz-utils

case $(uname -m) in
x86_64 | x64) architecture="x64" ;;
arm64 | aarch64) architecture="arm64" ;;
esac

curl --retry 3 -LO "https://nodejs.org/dist/v$nodeVersion/node-v$nodeVersion-linux-$architecture.tar.xz"
curl --retry 3 -LO "https://nodejs.org/dist/v$nodeVersion/SHASUMS256.txt.asc"

# Keyring source: https://raw.githubusercontent.com/nodejs/release-keys/refs/heads/main/gpg/pubring.kbx
gpgv --keyring="/node/node-pubring.kbx" --output SHA256SUMS <SHASUMS256.txt.asc
archive=$(sha256sum --check --ignore-missing SHA256SUMS | sed -e "s/: OK$//g")

tar xf "$archive"
folder=$(basename --suffix=.tar.xz "$archive")
mv "$folder" extracted
find extracted -maxdepth 1 -type f -exec rm {} \;
