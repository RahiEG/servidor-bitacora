import http from 'http';
import fs from 'fs';
import path from 'path';

// Ruta del archivo de texto
const rutaArchivo = path.join('datos', 'mensaje.txt');

// Mostrar configuración
console.log(`[Configuración] La ruta del archivo a leer es: ${rutaArchivo}`);

// Crear servidor
const server = http.createServer((req, res) => {

    console.log(`[Petición] Se recibió una solicitud en la ruta: ${req.url}`);

    const contenidoTexto = fs.readFileSync(rutaArchivo, 'utf-8');

    // Configuración de respuesta
    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    // HTML dinámico
    const respuestaHTML = `
    <html>
    <head>
        <title>Servidor Bitácora</title>
        <style>
            body {
                font-family: sans-serif;
                text-align: center;
                margin-top: 50px;
                background-color: #f4f4f9;
            }

            .contenedor {
                background: white;
                padding: 20px;
                display: inline-block;
                border-radius: 8px;
                box-shadow: 0 0 10px rgba(0,0,0,0.1);
            }

            h1 {
                color: #333;
            }

            p {
                color: #666;
                font-style: italic;
                font-size: 1.2em;
            }
        </style>
    </head>
    <body>
        <div class="contenedor">
            <h1>Respuesta dinámica del servidor</h1>
            <p>"${contenidoTexto}"</p>
            <small>Leído del disco duro exitosamente de forma síncrona.</small>
        </div>
    </body>
    </html>
    `;

    res.end(respuestaHTML);
});

// Puerto del servidor
const PUERTO = 3000;

// Iniciar servidor
server.listen(PUERTO, () => {
    console.log(`\n=== SERVIDOR EN EJECUCIÓN ===`);
    console.log(`Ingresa desde tu navegador a: http://localhost:${PUERTO}`);
    console.log(`Para apagar el servidor, presiona Ctrl + C en esta terminal.\n`);
});