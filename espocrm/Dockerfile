FROM espocrm/espocrm:latest

# Bake Astra Pathways custom CRM entities, fields, and layouts into image
COPY custom/Espo /opt/astra-custom/Espo
COPY client-custom /opt/astra-custom/client-custom
COPY provision-astra.php /opt/astra-custom/provision-astra.php
COPY render-entrypoint.sh /usr/local/bin/render-entrypoint.sh
COPY apache2-astra-start /usr/local/bin/apache2-astra-start

RUN chmod +x /usr/local/bin/render-entrypoint.sh /usr/local/bin/apache2-astra-start

ENTRYPOINT ["/usr/local/bin/render-entrypoint.sh"]
CMD ["apache2-astra-start"]
