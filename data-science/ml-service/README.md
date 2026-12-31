# Finance AI – Microservicio de Clasificación de Transacciones

## 1. Descripción

Microservicio desarrollado en Python con FastAPI para clasificar descripciones de transacciones financieras mediante un modelo de Machine Learning entrenado previamente.

Forma parte del proyecto Finance AI y permite que el Backend pueda utilizar el clasificador mediante una API REST.

## 2. Tecnologías utilizadas

- Python 3.12
- FastAPI
- Uvicorn
- Scikit-learn
- Joblib
- NumPy
- SciPy

## 3. Estructura del proyecto

```text
Finance-AI/
├── models/
│   └── clasificador_transacciones.joblib
│
└── ml-service/
    ├── app/
    │   └── main.py
    ├── requirements.txt
    └── README.md
```

## 4. Instalación

Desde la carpeta `ml-service`, instalar las dependencias:

```bash
python -m pip install -r requirements.txt
```

## 5. Ejecución

Iniciar el servidor local con:

```bash
python -m uvicorn app.main:app --reload --port 8001
```

El servicio estará disponible en:

`http://127.0.0.1:8001`

## 6. Endpoints disponibles

### Verificación del servicio

**GET** `/internal/v1/salud`

Comprueba que el microservicio está operativo.

Respuesta:

```json
{
  "estado": "operativo"
}
```

### Clasificación de transacciones

**POST** `/internal/v1/clasificar`

Recibe una lista de descripciones y devuelve las categorías predichas por el modelo.

Ejemplo de solicitud:

```json
{
  "textos": [
    "STARBUCKS COFFEE",
    "UBER TRIP",
    "WALMART STORE",
    "NETFLIX SUBSCRIPTION"
  ]
}
```

Ejemplo de respuesta:

```json
{
  "modelo": {
    "nombre": "texto_train",
    "version": "2.0.0"
  },
  "predicciones": [
    {"etiqueta": "Alimentación", "puntaje": null},
    {"etiqueta": "Transporte", "puntaje": null},
    {"etiqueta": "Otros", "puntaje": null},
    {"etiqueta": "Ocio", "puntaje": null}
  ]
}
```

## 7. Modelo de Machine Learning

El microservicio utiliza el modelo serializado:

`models/clasificador_transacciones.joblib`

El archivo contiene el pipeline entrenado de TF-IDF combinado (palabras y caracteres) y Logistic Regression.

Resultados de evaluación del modelo:

- F1 Macro en validación cruzada: 0.5979.
- F1 Macro en test: 0.5901.
- Accuracy en test: 0.61.

## 8. Limitaciones

El modelo presenta diferencias de desempeño entre categorías. En particular, las categorías `Otros` y `Transporte` requieren mejoras.

El campo `puntaje` se devuelve actualmente como `null`, ya que no se ha implementado una definición de confianza o probabilidad en el contrato de respuesta.

El servicio ha sido probado localmente. No representa todavía una implementación en producción ni una integración confirmada con el Backend Java.

## 9. Estado actual

Microservicio funcional en entorno local, con carga del modelo serializado, endpoint de salud y endpoint de clasificación probados satisfactoriamente.