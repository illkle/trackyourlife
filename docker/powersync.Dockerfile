FROM journeyapps/powersync-service:1.31.1

COPY --chmod=644 docker/powersync.yaml /powersync.yaml
ENV POWERSYNC_CONFIG_PATH=/powersync.yaml
