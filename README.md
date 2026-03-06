# 📦 Pocki AI Assistant -- WhatsApp Bot

Bot desarrollado con **NestJS** que recibe mensajes de usuario, analiza
la intención utilizando **OpenAI**, ejecuta herramientas personalizadas
(tools) como **scraping del precio del dólar (TRM)** y responde con el
resultado procesado.

Este proyecto fue desarrollado como parte de una **prueba técnica para
desarrollador/a Fullstack Junior**.

------------------------------------------------------------------------

# Tecnologías utilizadas

-   Node.js
-   NestJS
-   OpenAI API
-   TypeORM
-   SQLite (para desarrollo)
-   Axios
-   Cheerio (Web Scraping)
-   Postman para pruebas

------------------------------------------------------------------------

# Arquitectura del proyecto

El sistema sigue una **arquitectura modular** separando
responsabilidades.

    src
     ├ chat
     │   ├ chat.controller.ts
     │   ├ chat.service.ts
     │
     ├ openai
     │   └ openai.service.ts
     │
     ├ tools
     │   └ trm.tool.ts
     │
     ├ messages
     │   └ message.entity.ts
     │
     ├ app.module.ts
     └ main.ts

### Flujo del sistema

Usuario\
↓\
Endpoint `/chat`\
↓\
ChatService\
↓\
OpenAI analiza intención\
↓\
Si detecta TRM → ejecuta tool scraping\
↓\
Obtiene TRM\
↓\
Devuelve respuesta al usuario\
↓\
Persistencia en base de datos

------------------------------------------------------------------------

# Detección de intención con OpenAI

El sistema utiliza **OpenAI** para clasificar la intención del usuario.

Prompt utilizado:

    Clasifica la intención del usuario.

    Si pregunta por el precio del dólar responde: TRM
    Si no responde: CHAT

Esto permite decidir dinámicamente si se debe ejecutar una herramienta.

------------------------------------------------------------------------

# 🛠 Tool implementada

### Scraping TRM (precio del dólar en Colombia)

Se implementó una herramienta personalizada que obtiene el precio actual
del dólar mediante **web scraping**.

Tecnologías utilizadas:

-   Axios
-   Cheerio

Ejemplo de respuesta:

     La TRM actual es 4,120 COP

------------------------------------------------------------------------

# Persistencia de datos

Se utilizó **TypeORM** con **SQLite** para persistir las conversaciones.

Entidad:

    Message
    - id
    - userMessage
    - botReply

SQLite se utilizó para simplificar la ejecución local, pero la
arquitectura permite cambiar fácilmente a **PostgreSQL o MySQL**.

------------------------------------------------------------------------

# ⚙️ Instalación del proyecto

## 1️⃣ Clonar repositorio

``` bash
git https://github.com/sarapalacio0115/Pocki-Asistente-Virtual.git
cd pocki-bot
```

## Instalar dependencias

``` bash
npm install
```

## Configurar variables de entorno

Crear archivo `.env` en la raíz del proyecto:

    OPENAI_API_KEY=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
    VERIFY_TOKEN=pocki_verify_token

## Ejecutar proyecto

``` bash
npm run start:dev
```

Servidor disponible en:

    http://localhost:3000

------------------------------------------------------------------------

# Probar el bot

Endpoint:

    POST /chat

Ejemplo:

    POST http://localhost:3000/chat

Body:

``` json
{
 "message": "¿A cuánto está el dólar?"
}
```

Respuesta esperada:

``` json
{
 "reply": "La TRM actual es 4,100 COP"
}
```

------------------------------------------------------------------------

# Integración con WhatsApp

El sistema fue diseñado para integrarse con **Meta WhatsApp Cloud API**
mediante webhooks.

Flujo esperado:

WhatsApp User\
↓\
Meta Cloud API\
↓\
Webhook NestJS\
↓\
OpenAI Intent Detection\
↓\
Tool Execution\
↓\
Respuesta al usuario

Para pruebas locales se utilizó el endpoint `/chat` que simula el
comportamiento del webhook.

------------------------------------------------------------------------

# Decisiones técnicas

-   **NestJS** por su arquitectura modular y escalabilidad.
-   **TypeORM** para manejar persistencia de manera flexible.
-   **SQLite** para simplificar el entorno local.
-   **OpenAI** para detección de intención del usuario.
-   **Tools desacopladas** para permitir agregar nuevas funcionalidades
    fácilmente.

------------------------------------------------------------------------

# Posibles mejoras

-   Integración completa con WhatsApp Cloud API
-   Implementar múltiples tools dinámicas
-   Manejo avanzado de prompts con OpenAI
-   Caché de resultados para TRM
-   Manejo de contexto conversacional

------------------------------------------------------------------------

# Autor

Sara Palacio, proyecto desarrollado como parte de una **prueba técnica Fullstack
Junior**.
