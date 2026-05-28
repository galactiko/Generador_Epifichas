@echo off

echo ==========================================
echo INICIANDO SISTEMA EPIFICHAS
echo ==========================================

docker-compose up -d --build

echo.
echo ==========================================
echo SISTEMA INICIADO
echo Frontend: http://localhost:3000
echo Backend: http://localhost:8000
echo ==========================================

pause