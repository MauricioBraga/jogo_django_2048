#!/usr/bin/env bash
# setup.sh — Instala dependências, aplica migrações e inicia o servidor
set -e

echo "📦 Instalando dependências..."
pip install -r requirements.txt

echo "🗄️  Aplicando migrações..."
python manage.py migrate

echo "🚀 Iniciando servidor em http://127.0.0.1:8000"
python manage.py runserver
