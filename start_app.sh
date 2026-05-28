#!/bin/bash

echo "=============================================="
echo "Starting Application in Docker"
echo "=============================================="

echo "Verifying network..."
if ! docker network ls | grep -q "app_network"; then
    echo "Creating network app_network..."
    docker network create app_network
fi

echo "Building and starting containers..."
docker-compose down
docker-compose up -d --build

echo "=============================================="
echo "Containers started successfully."
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:8000"
echo "=============================================="
