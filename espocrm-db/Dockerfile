FROM mariadb:11

COPY render-db-entrypoint.sh /usr/local/bin/render-db-entrypoint.sh
RUN chmod +x /usr/local/bin/render-db-entrypoint.sh

EXPOSE 3306

ENTRYPOINT ["/usr/local/bin/render-db-entrypoint.sh"]
CMD ["mariadbd"]
