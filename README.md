# Landing Empleabilidad 360°

Página principal de Empleabilidad 360° Oil & Gas. Presenta y vende el ebook **Método 360°**, muestra los casos de éxito y lleva al simulador de empleabilidad y a la landing del ebook. La compra se hace en Hotmart y las consultas llegan por WhatsApp.

## Tecnología

| Carpeta | Qué es | Puerto |
| --- | --- | --- |
| `client/` | Landing en React, con Vite, TypeScript y CSS Modules | 5175 |
| `server/` | API en Next.js, que informa el precio y el descuento | 4002 |

No usa base de datos: la landing no guarda datos de los visitantes.

## Instalación

Hace falta Node.js 22.18 o superior.

```bash
git clone https://github.com/humbuck3r/360Landing.git
cd 360Landing
npm install
cp client/.env.example client/.env
cp server/.env.example server/.env
npm run dev
```

Abrir http://localhost:5175.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Levanta la landing y la API para desarrollar |
| `npm run build` | Compila las dos partes para producción |
| `npm run start -w server` | Levanta la API ya compilada |
| `npm test` | Corre las pruebas del cálculo de la oferta |
| `npm run typecheck` | Revisa los tipos de TypeScript |

## Configuración

Los archivos `.env` no se suben al repositorio. Después de cambiar uno, hay que reiniciar `npm run dev`.

**`client/.env`**: todo lo que empieza con `VITE_` queda visible en la web, así que no van claves acá.

| Variable | Para qué |
| --- | --- |
| `VITE_API_URL` | Dirección de la API |
| `VITE_CHECKOUT_URL` | Link de compra en Hotmart |
| `VITE_INSTAGRAM_URL` | Perfil de Instagram |
| `VITE_WHATSAPP_NUMBER` | WhatsApp de contacto, con código de país y sin espacios. Vacío = no se muestra |
| `VITE_COMMUNITY_URL` | Invitación al grupo de la comunidad. Vacío = no se muestra el botón |
| `VITE_SIMULATOR_URL` | Dirección del simulador. Vacío = no se muestran sus enlaces |
| `VITE_EBOOK_URL` | Dirección de la landing del ebook. Vacío = no se muestran sus enlaces |

**`server/.env`**

| Variable | Para qué |
| --- | --- |
| `CLIENT_ORIGIN` | Dirección de la landing, para permitir sus consultas a la API |
| `CURRENCY` | Moneda, por ejemplo `ARS` |
| `PRICE` | Precio vigente |
| `REGULAR_PRICE` | Precio anterior. Si es igual a `PRICE`, no se muestra descuento |

## Dónde se cambia cada cosa

| Qué | Dónde |
| --- | --- |
| Precio (el % OFF y el ahorro se calculan solos) | `server/.env` |
| Links, teléfono y direcciones de las otras webs | `client/.env` |
| Módulos, casos de éxito, preguntas frecuentes, términos e imágenes | `client/src/content/landing.ts` |
| Títulos y párrafos de cada sección | `client/src/components/sections/` |
| Título y descripción para Google y redes (dice "20% OFF" fijo) | `client/index.html` |
| Colores y tipografías | `client/src/styles/global.css` |
| Imágenes | `client/public/images/` |

## API

- `GET /api/offer`: precio vigente, precio anterior, descuento y ahorro.
- `GET /api/health`: estado del server.

## Publicar

1. En el servidor, clonar el repositorio, correr `npm install` y crear los dos `.env` con las direcciones reales (`https://...`), no las de `localhost`.
2. Correr `npm run build`. Las variables de `client/.env` quedan fijas al compilar: si cambia alguna, hay que volver a compilar.
3. Servir la carpeta `client/dist` como sitio estático.
4. Dejar la API corriendo con `npm run start -w server` y redirigir hacia el puerto 4002 las consultas a `/api/`. En ese caso, `VITE_API_URL` y `CLIENT_ORIGIN` son el mismo dominio de la landing.

Para cambiar el precio en producción alcanza con editar `server/.env` y reiniciar la API.

## Versiones anteriores

Hay un commit por cada cambio de diseño (`git log --oneline`) y una etiqueta por cada ronda. Para ver una, `git checkout version-5`; para volver a la última, `git checkout main`.

| Etiqueta | Qué tiene |
| --- | --- |
| `version-anterior` | Copia del prototipo |
| `version-2` | Primera ronda de mejoras |
| `version-3` | Animaciones al bajar |
| `version-4` | Módulos y adelantos del ebook |
| `version-5` | Favicon |
| `version-6` | Casos de éxito |

## Contenido protegido

El ebook es un producto pago. Este repositorio tiene solo capturas elegidas, y en los adelantos el contenido está borroneado. No subir el PDF.
