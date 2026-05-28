@echo off

echo ==========================================
echo INICIANDO SISTEMA EPIFICHAS
echo ==========================================

echo.
echo Verificando Docker Desktop...

:waitdocker
docker info >nul 2>&1

if errorlevel 1 (
    echo Esperando a que Docker inicie...
    timeout /t 5 >nul
    goto waitdocker
)

echo Docker iniciado correctamente.
echo.

docker-compose up -d --build

echo.
echo ==========================================
echo SISTEMA INICIADO
echo.
echo Frontend:
echo http://192.168.29.135:3000
echo ==========================================

pause