#!/bin/bash

cd "$WORKSPACE_DIR"
if [ -f .sbx/install.sh ]; then
  .sbx/install.sh
fi
sudo rm /etc/sudoers.d/sbx-install
