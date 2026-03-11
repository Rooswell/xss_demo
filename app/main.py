from fastapi import FastAPI, Form
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI()

# "Base de datos" temporal en memoria
comments_db = []

# Servir archivos estáticos
app.mount("/static", StaticFiles(directory="app/static"), name="static")


@app.get("/")
def read_index():
    return FileResponse("app/static/index.html")


@app.get("/comments")
def get_comments():
    return {"comments": comments_db}


@app.post("/comments")
def add_comment(comment: str = Form(...)):
    comments_db.append(comment)
    return {"message": "Comentario guardado correctamente"}