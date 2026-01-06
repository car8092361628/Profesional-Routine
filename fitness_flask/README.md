# Fitness Flask App

Aplicación web ligera de rutinas de ejercicio construida con Flask.

## Descripción

Esta aplicación permite a los usuarios explorar rutinas de ejercicio, ver detalles de cada rutina y hacer seguimiento de su progreso. Utiliza Flask como servidor ligero para renderizar vistas, con datos almacenados en archivos JSON locales.

## Características

- Listado de rutinas con filtros por nivel, objetivo y duración
- Detalle de rutinas con ejercicios
- Seguimiento de progreso persistente usando archivos JSON del servidor
- Temporizador simple para ejercicios
- Login simulado con redes sociales (Google, Facebook, Twitter, GitHub)
- Diseño responsive con Bootstrap

## Instalación

1. Clona el repositorio
2. Crea un entorno virtual: `python -m venv venv`
3. Activa el entorno: `venv\Scripts\activate` (Windows)
4. Instala dependencias: `pip install -r requirements.txt`
5. Ejecuta la aplicación: `python app.py`

## Estructura del Proyecto

- `app.py`: Punto de entrada de la aplicación
- `app/__init__.py`: Inicialización de la app Flask
- `app/routes.py`: Definición de rutas
- `app/templates/`: Plantillas Jinja2
- `app/static/`: Archivos estáticos (CSS, JS, datos JSON, imágenes)
- `requirements.txt`: Dependencias Python

## Uso

- Visita la página principal para una introducción
- Haz login simulado con redes sociales desde la navegación
- Navega a "Rutinas" para ver y filtrar rutinas disponibles
- Haz clic en "Ver Detalles" para ver ejercicios de una rutina
- Usa "Marcar Completado" para registrar progreso
- Revisa tu progreso en la página "Progreso"

## Tecnologías

- Python 3.x
- Flask
- Bootstrap 5
- JavaScript Vanilla
- JSON para datos locales