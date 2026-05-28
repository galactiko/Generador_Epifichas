#!/bin/bash

# Aplicar migraciones
echo "Aplicando migraciones de base de datos..."
python manage.py makemigrations api
python manage.py migrate

# Inicializar base de datos
echo "Inicializando base de datos con admin y muestras..."
python manage.py init_db

# Ejecutar comando pasado al contenedor (ej: gunicorn)
exec "$@"
