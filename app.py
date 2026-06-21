from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app) # Permite que el HTML hable con Python sin bloqueos

# Funcion para conectarse a la nueva base de datos
def conectar_bd():
    return mysql.connector.connect(
        host="localhost",
        user="root", 
        password="", 
        database="control_accesos_db" # Nombre de la nueva BD
    )

# 1. LEER LOS DATOS (Para el guardia y el admin)
@app.route('/api/visitas', methods=['GET'])
def obtener_visitas():
    conexion = conectar_bd()
    cursor = conexion.cursor(dictionary=True)
    
    # Unimos las tablas para mandar la informacion completa a la pagina web
    sql = """
        SELECT 
            ae.id_asistencia AS id,
            v.numero_documento AS documento,
            v.nombre_completo AS nombre,
            e.fecha_evento AS fecha,
            e.descripcion_motivo AS motivo,
            u.nombre_unidad AS unidad,
            ae.ingreso_efectivo AS estado
        FROM asistencia_eventos ae
        JOIN visitantes v ON ae.id_visitante = v.id_visitante
        JOIN eventos e ON ae.id_evento = e.id_evento
        JOIN unidades u ON e.id_unidad_responsable = u.id_unidad
    """
    cursor.execute(sql)
    resultados = cursor.fetchall()
    
    visitas = []
    for fila in resultados:
        visita = {
            "id": fila['id'],
            "motivo": fila['motivo'],
            "documento": fila['documento'],
            "nombre": fila['nombre'],
            "fecha": str(fila['fecha']),
            "unidad": fila['unidad'],
            "estado": "Asistió" if fila['estado'] == 1 else "Pendiente",
            "vehiculo": None # Simplificado para la vista
        }
        visitas.append(visita)

    cursor.close()
    conexion.close()
    return jsonify(visitas)

# 2. GUARDAR UNA NUEVA VISITA (Panel del Funcionario)
@app.route('/api/visitas', methods=['POST'])
def crear_visita():
    datos = request.json
    conexion = conectar_bd()
    cursor = conexion.cursor()
    
    # PASO A: Guardar al Visitante
    sql_visitante = "INSERT INTO visitantes (tipo_documento, numero_documento, nombre_completo, telefono) VALUES (%s, %s, %s, %s)"
    cursor.execute(sql_visitante, (datos['tipoDoc'], datos['documento'], datos['nombre'], 'S/N'))
    id_visitante = cursor.lastrowid # Rescatamos el ID generado
    
    # PASO B: Si viene en vehiculo, lo guardamos asociado al visitante
    if datos.get('vehiculo'):
        sql_vehiculo = "INSERT INTO vehiculos (id_visitante, marca, modelo, color, patente) VALUES (%s, %s, %s, %s, %s)"
        cursor.execute(sql_vehiculo, (id_visitante, datos['vehiculo']['marca'], 'N/A', 'N/A', datos['vehiculo']['patente']))

    # PASO C: Guardar el Evento (Fijamos la unidad a 1 por defecto para facilitar el codigo)
    sql_evento = "INSERT INTO eventos (descripcion_motivo, fecha_evento, id_anfitrion_principal, id_unidad_responsable) VALUES (%s, %s, %s, %s)"
    cursor.execute(sql_evento, (datos['motivo'], datos['fecha'], 2, 1))
    id_evento = cursor.lastrowid # Rescatamos el ID generado
    
    # PASO D: Unir Visitante y Evento en la tabla de Asistencia (Queda en False por defecto)
    sql_asistencia = "INSERT INTO asistencia_eventos (id_evento, id_visitante, ingreso_efectivo) VALUES (%s, %s, FALSE)"
    cursor.execute(sql_asistencia, (id_evento, id_visitante))

    # Confirmamos los cambios en la BD
    conexion.commit()
    cursor.close()
    conexion.close()
    return jsonify({"mensaje": "Visita guardada correctamente en las tablas"}), 201

# 3. MARCAR LA LLEGADA (Panel del Guardia)
@app.route('/api/visitas/<int:id_asistencia>', methods=['PUT'])
def marcar_asistencia(id_asistencia):
    conexion = conectar_bd()
    cursor = conexion.cursor()
    
    # Cambiamos el estado a TRUE (Asistió)
    sql = "UPDATE asistencia_eventos SET ingreso_efectivo = TRUE WHERE id_asistencia = %s"
    cursor.execute(sql, (id_asistencia,))
    
    conexion.commit()
    cursor.close()
    conexion.close()
    return jsonify({"mensaje": "Asistencia actualizada"})

if __name__ == '__main__':
    app.run(debug=True, port=5000)