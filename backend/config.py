import os


class Config:
    DEBUG = os.getenv("FLASK_DEBUG", "True").lower() == "true"

    HOST = os.getenv(
        "FLASK_HOST",
        "127.0.0.1"
    )

    PORT = int(
        os.getenv(
            "FLASK_PORT",
            "5000"
        )
    )

    GITHUB_USER = os.getenv(
        "GITHUB_USER",
        "helltsuki"
    )