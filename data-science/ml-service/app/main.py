
from pathlib import Path

import joblib
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field


# Rutas
RUTA_BASE = Path(__file__).resolve().parents[2]
RUTA_MODELO = RUTA_BASE / "models" / "clasificador_transacciones.joblib"


# Cargar modelo entrenado
modelo = joblib.load(RUTA_MODELO)


# Inicializar API
app = FastAPI(
    title="Finance AI - Clasificador de Transacciones",
    version="2.0.0"
)


# Estructura de entrada
class SolicitudClasificacion(BaseModel):
    textos: list[str] = Field(min_length=1)


@app.get("/internal/v1/salud")
def verificar_salud():
    return {"estado": "operativo"}


@app.post("/internal/v1/clasificar")
def clasificar(solicitud: SolicitudClasificacion):

    textos = [texto.strip() for texto in solicitud.textos]

    if any(not texto for texto in textos):
        raise HTTPException(
            status_code=400,
            detail="Todos los textos deben contener información."
        )

    try:
        predicciones = modelo.predict(textos)

        return {
            "modelo": {
                "nombre": "texto_train",
                "version": "2.0.0"
            },
            "predicciones": [
                {
                    "etiqueta": str(etiqueta),
                    "puntaje": None
                }
                for etiqueta in predicciones
            ]
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Error al clasificar: {str(error)}"
        )
