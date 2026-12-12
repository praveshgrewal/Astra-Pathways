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

# Sync versioned custom Astra schemas, CSS themes, and brand logos into EspoCRM directories
mkdir -p /var/www/html/custom /var/www/html/client/custom
if [ -d /opt/astra-custom/Espo ]; then
  cp -a /opt/astra-custom/Espo /var/www/html/custom/
fi
if [ -d /opt/astra-custom/client-custom ]; then
  cp -a /opt/astra-custom/client-custom/. /var/www/html/client/custom/
fi
if [ -f /var/www/html/client/custom/img/astra-crm-logo.svg ]; then
  cp -f /var/www/html/client/custom/img/astra-crm-logo.svg /var/www/html/client/img/logo.svg
  cp -f /var/www/html/client/custom/img/astra-crm-logo.svg /var/www/html/client/img/logo-light.svg
  [ -f /var/www/html/client/img/logo-dark.svg ] && cp -f /var/www/html/client/custom/img/astra-crm-logo.svg /var/www/html/client/img/logo-dark.svg || true
fi
if [ -f /var/www/html/client/custom/img/astra-favicon.svg ]; then
  cp -f /var/www/html/client/custom/img/astra-favicon.svg /var/www/html/client/img/favicon.svg
fi
if [ -f /var/www/html/client/custom/img/astra-favicon.ico ]; then
  cp -f /var/www/html/client/custom/img/astra-favicon.ico /var/www/html/client/img/favicon.ico
  cp -f /var/www/html/client/custom/img/astra-favicon.ico /var/www/html/favicon.ico
  [ -d /var/www/html/public ] && cp -f /var/www/html/client/custom/img/astra-favicon.ico /var/www/html/public/favicon.ico || true
fi
if [ -f /var/www/html/client/custom/img/astra-favicon-64.png ]; then
  cp -f /var/www/html/client/custom/img/astra-favicon-64.png /var/www/html/client/img/apple-touch-icon.png
fi
chown -R www-data:www-data /var/www/html/custom /var/www/html/client/custom /var/www/html/data

exec /usr/local/bin/docker-entrypoint.sh "$@"
