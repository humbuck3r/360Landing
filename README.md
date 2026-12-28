# Landing Empleabilidad 360°

Página principal de Empleabilidad 360° Oil & Gas. Presenta el Método 360°, los tres planes, los servicios individuales y los casos de éxito, y lleva a agendar un diagnóstico sin costo. También enlaza al simulador de empleabilidad y a la landing del ebook.

## Tecnología

| Carpeta | Qué es | Puerto |
| --- | --- | --- |
| `client/` | Landing en React, con Vite, TypeScript y CSS Modules | 5175 |
| `server/` | API en Next.js, que informa el precio del ebook | 4002 |

No usa base de datos propia: el formulario previo a la agenda se guarda en la del simulador.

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
| `VITE_INSTAGRAM_URL`, `VITE_LINKEDIN_URL` | Redes del pie. Vacío = no se muestra |
| `VITE_CALENDLY_URL` | Agenda del diagnóstico. Si falta la línea, se usa la de Empleabilidad 360°; vacía = se coordina por WhatsApp |
| `VITE_WHATSAPP_NUMBER` | WhatsApp de contacto, con código de país y sin espacios. Vacío = no se muestra |
| `VITE_SIMULATOR_URL` | Dirección del simulador. Vacío = no se muestran sus enlaces ni se guardan los formularios |
| `VITE_EBOOK_URL` | Dirección de la landing del ebook. Vacío = no se muestran sus enlaces |

**`server/.env`**

| Variable | Para qué |
| --- | --- |
| `CLIENT_ORIGIN` | Dirección de la landing, para permitir sus consultas a la API |
| `CURRENCY` | Moneda, por ejemplo `ARS` |
| `PRICE` | Precio vigente del ebook |
| `REGULAR_PRICE` | Precio anterior del ebook. La API lo informa, pero esta landing no lo muestra |

## Dónde se cambia cada cosa

| Qué | Dónde |
| --- | --- |
| Precio del ebook | `server/.env` |
| Planes y servicios, con sus precios; preguntas del formulario previo a la agenda | `client/src/content/landing.ts` |
| Links, teléfono y direcciones de las otras webs | `client/.env` |
| Problemas, pilares, casos de éxito, preguntas frecuentes, términos e imágenes | `client/src/content/landing.ts` |
| Títulos y párrafos de cada sección | `client/src/components/sections/` |
| Título y descripción para Google y redes | `client/index.html` |
| Colores y tipografías | `client/src/styles/global.css` |
| Imágenes y video de portada | `client/public/images/` y `client/public/videos/` |

## API

- `GET /api/offer`: precio vigente, precio anterior, descuento y ahorro.
- `GET /api/health`: estado del server.

## Formulario previo a la agenda

Antes del calendario se piden los datos y cuatro preguntas. Al enviarlo:

- **Se guarda en el simulador** (`POST /api/form-requests`) y se ve en su panel, en "Datos de formulario", aunque la persona después no elija horario. Hace falta que el simulador esté publicado, que `VITE_SIMULATOR_URL` sea su dirección y que `LANDING_ORIGIN`, en el `server/.env` del simulador, sea la de esta landing. Si no responde, la persona igual puede agendar.
- **Completa la reserva de Calendly**, que ubica los datos por el orden de las preguntas del evento: la 2 es el WhatsApp. Si se agrega una tercera, de varias líneas, también recibe las cuatro respuestas. Si cambia ese orden, ajustar `calendlyLink` en `client/src/lib/config.ts`.

## Publicar

1. En el servidor, clonar el repositorio, correr `npm install` y crear los dos `.env` con las direcciones reales (`https://...`), no las de `localhost`.
2. Correr `npm run build`. Las variables de `client/.env` quedan fijas al compilar: si cambia alguna, hay que volver a compilar.
3. Servir la carpeta `client/dist` como sitio estático.
4. Dejar la API corriendo con `npm run start -w server` y redirigir hacia el puerto 4002 las consultas a `/api/`. En ese caso, `VITE_API_URL` y `CLIENT_ORIGIN` son el mismo dominio de la landing.

Para cambiar el precio del ebook en producción alcanza con editar `server/.env` y reiniciar la API.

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
| `version-7` | Última versión centrada en el ebook, con WhatsApp |
| `version-8` | Nuevo enfoque: programas y diagnóstico |
| `version-9` | Video en la portada |
| `version-10` | Rediseño visual: portada, casillas, casos, programas y diagnóstico |
| `version-11` | Agenda de Calendly en el diagnóstico |
| `version-12` | Antes de los cambios pedidos el 28/12 |
| `version-13` | Cambios pedidos el 28/12: planes, servicios, formulario, aviso inicial y términos |
| `version-14` | Título sobre el video, texto nuevo del aviso inicial y formularios guardados en el simulador |

## Contenido protegido

El ebook es un producto pago: no subir el PDF a este repositorio.
