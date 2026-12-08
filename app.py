import os

from flask import Flask, jsonify, render_template

app = Flask(__name__)
# Respuestas JSON legibles: los acentos se muestran tal cual, no como \u00f3.
app.json.ensure_ascii = False

FRASES = [
    {"id": 1, "texto": "Cada paso pequeño también cuenta.", "autor": "Anónimo"},
    {"id": 2, "texto": "La constancia convierte planes en resultados.", "autor": "Anónimo"},
    {"id": 3, "texto": "Empieza con lo que tienes y mejora en el camino.", "autor": "Anónimo"},
    {"id": 4, "texto": "Aprender algo nuevo siempre es una buena inversión.", "autor": "Anónimo"},
]

USUARIOS = [
    {"id": 1, "nombre": "Ana López", "email": "ana@example.com", "rol": "Diseñadora"},
    {"id": 2, "nombre": "Carlos Pérez", "email": "carlos@example.com", "rol": "Desarrollador"},
    {"id": 3, "nombre": "María Gómez", "email": "maria@example.com", "rol": "Product Manager"},
]


def respuesta_exitosa(data, mensaje):
    return jsonify({"ok": True, "mensaje": mensaje, "data": data}), 200


@app.get("/")
def inicio():
    return render_template("index.html")


@app.get("/frases")
def obtener_frases():
    return respuesta_exitosa(FRASES, "Frases obtenidas correctamente.")


@app.get("/usuarios")
def obtener_usuarios():
    return respuesta_exitosa(USUARIOS, "Usuarios obtenidos correctamente.")


@app.errorhandler(404)
def recurso_no_encontrado(_error):
    return jsonify(
        {
            "ok": False,
            "mensaje": "El recurso solicitado no existe.",
            "data": None,
        }
    ), 404


@app.errorhandler(500)
def error_interno(_error):
    return jsonify(
        {
            "ok": False,
            "mensaje": "Ocurrió un error interno en el servidor.",
            "data": None,
        }
    ), 500


if __name__ == "__main__":
    # El depurador solo se activa a proposito con FLASK_DEBUG=1.
    # Nunca debe quedar encendido en un servidor accesible desde internet.
    app.run(
        host=os.getenv("HOST", "127.0.0.1"),
        port=int(os.getenv("PORT", "5000")),
        debug=os.getenv("FLASK_DEBUG", "0") == "1",
    )
