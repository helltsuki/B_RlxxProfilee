from flask import Flask, jsonify, send_from_directory
from pathlib import Path

from config import Config


BASE_DIR = Path(__file__).resolve().parent.parent


app = Flask(
    __name__,
    static_folder=str(BASE_DIR),
    static_url_path=""
)


app.config.from_object(Config)


@app.route("/")
def home():

    return send_from_directory(
        BASE_DIR,
        "index.html"
    )


@app.route("/api/status")
def status():

    return jsonify({
        "system": "B_Rlxx.exe",
        "status": "ONLINE",
        "developer": "B_Rlxx",
        "version": "2.6.26"
    })


@app.route("/api/projects")
def projects():

    return jsonify({

        "projects": [

            {
                "id": 1,
                "name": "B_Rlxx.exe",
                "description": "Portfólio pessoal",
                "status": "ONLINE"
            },

            {
                "id": 2,
                "name": "PROJECT_02",
                "description": "Projeto futuro",
                "status": "WAITING"
            },

            {
                "id": 3,
                "name": "PROJECT_03",
                "description": "Projeto futuro",
                "status": "WAITING"
            }

        ]

    })


@app.route("/api/health")
def health():

    return jsonify({
        "status": "healthy"
    })


if __name__ == "__main__":

    app.run(
        host=app.config["HOST"],
        port=app.config["PORT"],
        debug=app.config["DEBUG"]
    )