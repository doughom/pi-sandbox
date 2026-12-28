#!/bin/bash

apt install --update --yes --no-install-recommends \
    ca-certificates \
    curl \
    fd-find \
    git \
    libatomic1 \
    nano \
    ripgrep \
    sudo
rm -rf /var/lib/apt/lists/*

mv /apt-retry /etc/apt/apt.conf.d/
mv /microsoft.gpg /usr/share/keyrings/
mv /microsoft.list /etc/apt/sources.list.d/
mv /sbx-install-sudoers /etc/sudoers.d/sbx-install

useradd --uid 1000 --shell /bin/bash --create-home agent

# Install pi globally using lockfile
tempDir=$(mktemp -d)
cd "$tempDir"
mv /package.json /package-lock.json .
npm install
cp -a node_modules/* /usr/local/lib/node_modules/
ln -s /usr/local/lib/node_modules/@earendil-works/pi-coding-agent/dist/bundle/cli.js /usr/local/bin/pi
ln -s /usr/local/lib/node_modules/@earendil-works/pi-ai/dist/cli.js /usr/local/bin/pi-ai
cd -
rm -rf "$tempDir"
rm /install.sh
