# Landing Empleabilidad 360°

- `client/`: landing en React (Vite + TypeScript), puerto 5175.
- `server/`: API en Next.js, puerto 4002.

## Arrancar

```
npm install
npm run dev
```

Abrir http://localhost:5175. En una PC nueva, copiar antes `client/.env.example` y `server/.env.example` como `.env`.

## Dónde se cambia cada cosa

| Qué | Dónde |
| --- | --- |
| Precio y precio anterior (el % OFF y el ahorro se calculan solos) | `server/.env` |
| Links de Hotmart e Instagram, número y grupo de WhatsApp, y direcciones del simulador y de la landing del ebook | `client/.env` |
| Listas, preguntas frecuentes, términos e imágenes | `client/src/content/landing.ts` |
| Títulos y párrafos de cada sección | `client/src/components/sections/` |
| Título y descripción para Google y redes (dice "20% OFF" fijo) | `client/index.html` |
| Colores y tipografías | `client/src/styles/global.css` |

Después de cambiar un `.env`, reiniciar `npm run dev`. Lo que empieza con `VITE_` es público: no poner claves ahí.

## API

- `GET /api/offer`: precio vigente, precio anterior, descuento y ahorro.
- `GET /api/health`: estado del server.

No usa base de datos: la landing no guarda datos y la compra se hace en Hotmart.

## Otros comandos

`npm test`, `npm run typecheck`, `npm run build`.

## Volver atrás

La landing tiene su propio historial de git, con un guardado por cada cambio de diseño.

- `git checkout version-anterior`: copia del prototipo, antes de las mejoras.
- `git checkout version-2`: primera ronda de mejoras.
- `git checkout version-3`: segunda ronda (animaciones), antes de sumar páginas y textos del ebook.
- `git checkout version-5`: con las páginas del ebook y el favicon, antes de los casos de éxito.
- `git checkout main`: la última versión.
- Lista de cambios: `git log --oneline`
