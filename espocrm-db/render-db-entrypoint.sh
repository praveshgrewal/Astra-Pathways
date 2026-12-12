#!/bin/bash
set -e

# Render Persistent Disks include an empty lost+found directory on ext4 mounts
if [ -d /var/lib/mysql/lost+found ]; then
  rmdir /var/lib/mysql/lost+found 2>/dev/null || true
fi

exec /usr/local/bin/docker-entrypoint.sh "$@"
