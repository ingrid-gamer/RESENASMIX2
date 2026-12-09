# LEVEL-UP GAMER — Frontend

Frontend React + Vite + Bootstrap 5 conectado a la API Spring Boot `/api/v1`.

## Requisitos

- Node.js 24.15.0 o superior (`.nvmrc`).
- npm.
- Backend en `http://localhost:8080`.
- Google Chrome para Karma `ChromeHeadless`.

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abrir `http://localhost:5173`. `frontend/.env` configura:

```env
VITE_API_URL=http://localhost:8080/api/v1
VITE_USE_BACKEND=true
```

Para activar el respaldo de `src/data/mockDatabase.js`, cambia `VITE_USE_BACKEND=false`.

## Pruebas y build

```bash
npm run test:karma
npm run build
npm run preview
```

Karma carga `src/**/*.spec.jsx`, transforma JSX con Babel y ejecuta Jasmine en Chrome Headless. Revisa `docs/Cobertura_Testing.md`.

## Estructura

- `src/components`: navegación, layout, tarjetas, formularios y componentes reutilizables.
- `src/contexts`: sesión, carrito y tema.
- `src/data`: datos simulados y regiones/comunas.
- `src/pages`: tienda pública, checkout y paneles.
- `src/services/api.js`: cliente REST y encabezado Bearer.
- `src/styles/theme.css`: nueve colores y variables light/dark.
- `src/utils/validators.js`: validadores de formularios.
- `karma.conf.cjs`: configuración Jasmine/Karma.
