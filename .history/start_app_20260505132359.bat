@echo off
echo ==============================================
echo Starting Application in Docker
echo ==============================================

echo Verifying network...
docker network ls | findstr "app_network" >nul
if errorlevel 1 (
    echo Creating network app_network...
    docker network create app_network
)

echo Building and starting containers...
docker-compose down
docker-compose up -d --build

echo ==============================================
echo Containers started successfully.
echo Frontend: http://localhost:3000
echo Backend: http://localhost:8000
echo ==============================================
pause
