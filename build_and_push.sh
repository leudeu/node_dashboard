#!/bin/bash

# Variables
NAMESPACE="4techcameroun/akwa2025"
IMAGE_NAME="node_dashboard"
VERSION="brice-v1"
LOG_FILE="pipeline.log"

echo "[$(date)] Starting CI/CD pipeline" >> $LOG_FILE

echo "[$(date)] Building Docker image..." >> $LOG_FILE
docker build -t $IMAGE_NAME . >> $LOG_FILE 2>&1

echo "[$(date)] Tagging Docker image..." >> $LOG_FILE
docker tag $IMAGE_NAME $NAMESPACE:$VERSION >> $LOG_FILE 2>&1

echo "[$(date)] Pushing Docker image to Docker Hub..." >> $LOG_FILE
docker push $NAMESPACE:$VERSION >> $LOG_FILE 2>&1

echo "[$(date)] Pipeline completed successfully" >> $LOG_FILE
