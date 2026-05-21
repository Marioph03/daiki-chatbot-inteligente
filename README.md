# 🤖 Daiki - Chatbot Inteligente con IA Local

![Daiki Logo](public/logo.png)

## 📌 Descripción del Proyecto

Daiki es un chatbot inteligente desarrollado como proyecto final de la asignatura de Programación de Inteligencia Artificial.

La aplicación permite mantener conversaciones en tiempo real con una inteligencia artificial local utilizando modelos LLM (Large Language Models) ejecutados mediante Ollama.

El objetivo principal del proyecto es desarrollar un asistente conversacional moderno inspirado en plataformas como ChatGPT, utilizando tecnologías actuales de frontend y backend junto con modelos open source gratuitos.

---

# 🚀 Características

✅ Interfaz moderna tipo ChatGPT  
✅ Historial de conversaciones  
✅ Chats persistentes mediante LocalStorage  
✅ IA ejecutada localmente  
✅ Uso de modelos LLM gratuitos  
✅ Comunicación cliente-servidor mediante API REST  
✅ Arquitectura Full Stack  
✅ Diseño responsive  
✅ Logo y branding personalizados  
✅ Múltiples conversaciones simultáneas  

---

# 🛠️ Tecnologías Utilizadas

## Frontend
- Angular
- TypeScript
- HTML5
- CSS3

## Backend
- Flask
- Flask-CORS
- Python

## Inteligencia Artificial
- Ollama
- Modelo Mistral / Llama3 / Phi3

---

# 🧠 Funcionamiento del Sistema

El sistema sigue una arquitectura cliente-servidor:

```text
Angular (Frontend)
        ↓
Flask API (Backend)
        ↓
Ollama
        ↓
Modelo LLM Local
```

1. El usuario escribe un mensaje desde la interfaz Angular.
2. Angular envía la petición al backend Flask.
3. Flask procesa la petición y la envía al modelo IA mediante Ollama.
4. El modelo genera una respuesta.
5. Flask devuelve la respuesta al frontend.
6. Angular muestra el mensaje en pantalla.

---

# 📂 Estructura del Proyecto

```text
Chatbot_Daiki/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── venv/
│
└── frontend/
    └── angular-chatbot/
        ├── src/
        ├── public/
        └── package.json
```

---

# ⚙️ Instalación del Proyecto

## 1️⃣ Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

---

# 2️⃣ Backend

## Acceder a la carpeta backend

```bash
cd backend
```

## Crear entorno virtual

```bash
python -m venv venv
```

## Activar entorno virtual

### Windows

```bash
.\venv\Scripts\Activate.ps1
```

## Instalar dependencias

```bash
pip install -r requirements.txt
```

---

# 3️⃣ Instalar Ollama

Descargar Ollama desde:

https://ollama.com/

---

# 4️⃣ Descargar modelo IA

```bash
ollama pull mistral
```

---

# 5️⃣ Ejecutar backend Flask

```bash
python app.py
```

Servidor:

```text
http://localhost:5000
```

---

# 6️⃣ Frontend Angular

## Acceder al frontend

```bash
cd frontend/angular-chatbot
```

## Instalar dependencias

```bash
npm install
```

## Ejecutar Angular

```bash
ng serve
```

Aplicación:

```text
http://localhost:4200
```

---

# 💾 Persistencia de Chats

El historial de conversaciones se almacena utilizando:

```text
localStorage
```

Esto permite:
- conservar conversaciones
- mantener múltiples chats
- recuperar mensajes al reiniciar la aplicación

---

# 🎨 Diseño de la Interfaz

La interfaz está inspirada en aplicaciones modernas de inteligencia artificial como ChatGPT.

Características visuales:
- modo oscuro
- sidebar de conversaciones
- animaciones suaves
- diseño responsive
- logo personalizado

---

# 🔒 Ventajas del Uso de IA Local

- No requiere pago de APIs
- Privacidad total
- Funcionamiento offline
- Menor dependencia de servicios externos
- Uso de modelos open source

---

# 📈 Posibles Mejoras Futuras

- Sistema de autenticación JWT
- Base de datos MySQL
- Streaming de respuestas
- Renderizado Markdown
- Subida y análisis de PDFs
- Integración RAG
- Reconocimiento de voz
- Síntesis de voz
- Soporte multiusuario
- Despliegue en la nube

---

# 👨‍💻 Autor

Mario Prada

Proyecto desarrollado para la asignatura de Programación de Inteligencia Artificial.

---

# 📄 Licencia

Proyecto desarrollado con fines educativos.