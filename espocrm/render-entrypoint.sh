#!/bin/bash
set -euo pipefail

LISTEN_PORT="${PORT:-80}"

# Bind Apache dynamically to Render's $PORT
sed -i "s/^Listen .*/Listen ${LISTEN_PORT}/" /etc/apache2/ports.conf
sed -i "s/<VirtualHost \*:.*>/<VirtualHost *:${LISTEN_PORT}>/" /etc/apache2/sites-available/000-default.conf

# Use Render's external HTTPS URL automatically if ESPOCRM_SITE_URL was not explicitly set
if [ -z "${ESPOCRM_SITE_URL:-}" ] && [ -n "${RENDER_EXTERNAL_URL:-}" ]; then
  export ESPOCRM_SITE_URL="${RENDER_EXTERNAL_URL}"
fi

# Clean ext4 persistent disk lost+found folder if present
if [ -d /var/www/html/data/lost+found ]; then
  rmdir /var/www/html/data/lost+found 2>/dev/null || true
fi

# Sync versioned custom Astra entity schemas into EspoCRM custom/ directories
mkdir -p /var/www/html/custom /var/www/html/client/custom
if [ -d /opt/astra-custom/Espo ]; then
  cp -a /opt/astra-custom/Espo /var/www/html/custom/
fi
if [ -d /opt/astra-custom/client-custom/modules ]; then
  cp -a /opt/astra-custom/client-custom/modules /var/www/html/client/custom/
fi
chown -R www-data:www-data /var/www/html/custom /var/www/html/client/custom /var/www/html/data

exec /usr/local/bin/docker-entrypoint.sh "$@"
