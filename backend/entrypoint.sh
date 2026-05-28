#!/bin/bash

echo "Esperando PostgreSQL..."

while ! nc -z db 5432; do
  sleep 1
done

echo "PostgreSQL iniciado."

# Aplicar migraciones
echo "Aplicando migraciones..."
python manage.py makemigrations api
python manage.py migrate

# Inicializar base de datos
echo "Inicializando base de datos..."
python manage.py init_db

# Ejecutar servidor
exec "$@"