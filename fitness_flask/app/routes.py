import json
import os
from flask import Blueprint, render_template, request, jsonify

main = Blueprint('main', __name__)

# Cargar datos desde JSON
DATA_PATH = os.path.join(os.path.dirname(__file__), 'static', 'data', 'rutinas.json')
USUARIOS_PATH = os.path.join(os.path.dirname(__file__), 'static', 'data', 'usuarios.json')

def load_rutinas():
    with open(DATA_PATH, 'r', encoding='utf-8') as f:
        return json.load(f)

def load_usuarios():
    with open(USUARIOS_PATH, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_usuarios(data):
    with open(USUARIOS_PATH, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=4)

@main.route('/')
def index():
    """Página principal (home)"""
    return render_template('index.html')

@main.route('/rutinas')
def rutinas():
    """Listado de rutinas con filtros opcionales"""
    rutinas_data = load_rutinas()
    nivel = request.args.get('nivel')
    objetivo = request.args.get('objetivo')
    duracion = request.args.get('duracion')

    # Filtrar rutinas
    if nivel:
        rutinas_data = [r for r in rutinas_data if r['nivel'] == nivel]
    if objetivo:
        rutinas_data = [r for r in rutinas_data if r['objetivo'] == objetivo]
    if duracion:
        rutinas_data = [r for r in rutinas_data if r['duracion'] <= int(duracion)]

    return render_template('rutinas.html', rutinas=rutinas_data)

@main.route('/rutina/<int:rutina_id>')
def rutina(rutina_id):
    """Detalle de una rutina específica"""
    rutinas_data = load_rutinas()
    rutina = next((r for r in rutinas_data if r['id'] == rutina_id), None)
    if not rutina:
        return render_template('404.html'), 404  # Asumir que hay un 404.html, pero por ahora omitir
    return render_template('rutina.html', rutina=rutina)

@main.route('/progreso')
def progreso():
    """Página de progreso del usuario"""
    return render_template('progreso.html')

@main.route('/login')
def login():
    """Página de login simulado"""
    return render_template('login.html')

@main.route('/api/guardar_progreso', methods=['POST'])
def guardar_progreso():
    """Guardar progreso en JSON del servidor"""
    data = request.get_json()
    if not data or 'progreso' not in data:
        return jsonify({'error': 'Datos inválidos'}), 400
    
    usuarios_data = load_usuarios()
    # Para simulación, guardar en progreso_global (sin usuario específico)
    usuarios_data['progreso_global'] = data['progreso']
    save_usuarios(usuarios_data)
    return jsonify({'success': True})

@main.route('/api/obtener_progreso', methods=['GET'])
def obtener_progreso():
    """Obtener progreso desde JSON del servidor"""
    usuarios_data = load_usuarios()
    return jsonify({'progreso': usuarios_data.get('progreso_global', {})})