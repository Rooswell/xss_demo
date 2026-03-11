Demostración de Vulnerabilidad Stored XSS – FastAPI

Repositorio que contiene un ejemplo práctico de una vulnerabilidad Stored XSS desarrollado como parte de la asignatura Seguridad Web.

Autor: Rooswell Vásquez Ruiz
Asignatura: Seguridad Web
Universidad: Universidad Internacional de Valencia (VIU)

1. Descripción del proyecto
   Este proyecto demuestra cómo puede producirse una vulnerabilidad Stored XSS en una aplicación web cuando el contenido introducido por un usuario se muestra posteriormente sin aplicar mecanismos de sanitización.

La aplicación permite a los usuarios introducir comentarios que posteriormente se muestran en la misma página.

Debido a que los comentarios se insertan en el DOM utilizando innerHTML, es posible ejecutar código JavaScript malicioso introducido por un atacante.

2. Tecnologías utilizadas
   Python
   FastAPI
   HTML
   CSS
   JavaScript

3. Estructura del proyecto
   xss_demo
   │
   ├── app
   │ ├── main.py
   │ └── static
   │ ├── index.html
   │ ├── script.js
   │ └── style.css
   │
   ├── requirements.txt
   └── README.md

4. Instalación
   4.1 Clonar el repositorio
   git clone https://github.com/Rooswell/xss_demo.git

4.2 Acceder al directorio del proyecto
cd xss_demo

4.3 Instalar las dependencias necesarias
pip install fastapi uvicorn python-multipart

5. Ejecución de la aplicación
   Para iniciar el servidor de desarrollo ejecutar:
   python -m uvicorn app.main:app --reload
   Luego abrir en el navegador:
   http://127.0.0.1:8000

6. Demostración de la vulnerabilidad
   Para demostrar la vulnerabilidad XSS se puede introducir el siguiente payload en el campo de comentarios:
   <img src=x onerror="alert('XSS ejecutado')">
   Cuando el comentario es mostrado nuevamente en la página, el navegador ejecuta el código JavaScript contenido en el payload, mostrando una ventana emergente.
   Esto demuestra la presencia de una vulnerabilidad Stored XSS.

7. Causa de la vulnerabilidad
   La vulnerabilidad ocurre porque el contenido introducido por el usuario se inserta directamente en el DOM mediante:
   div.innerHTML = comment;
   Esto provoca que el navegador interprete el contenido como HTML, permitiendo la ejecución de código JavaScript malicioso.
