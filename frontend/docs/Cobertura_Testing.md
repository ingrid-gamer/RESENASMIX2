# Cobertura de pruebas — Jasmine + Karma

## Configuración

El proyecto utiliza Jasmine como framework de pruebas y Karma como ejecutor en navegador. `karma.conf.cjs` carga los archivos `src/**/*.spec.jsx`, los procesa mediante Webpack y `babel-loader`, y transforma JSX con `@babel/preset-react` y sintaxis moderna con `@babel/preset-env`. El navegador configurado es `ChromeHeadless`.

Ejecutar desde `frontend/`:

```bash
npm install
npm run test:karma
```

Requisito: Google Chrome instalado en el equipo que ejecuta Karma.

## Suites y pilares de la pauta

| Pilar | Suite | Comprobación |
|---|---|---|
| Renderizado | `ProductsGrid.spec.jsx` | Muestra todos los productos recibidos como props. |
| Renderizado condicional | `ProductsGrid.spec.jsx` | Muestra la alerta de stock cuando `stock <= stockCritico`. |
| Props | `ProductCard.spec.jsx` | La tarjeta presenta nombre/precio y el botón reutilizable usa `label` y `ariaLabel`. |
| Estado | `LoginForm.spec.jsx` | Al escribir un correo no válido, el estado cambia y aparece el mensaje de validación. |
| Eventos | `ProductCard.spec.jsx` | El clic en añadir ejecuta el callback `onAdd` con el producto. |
| Eventos | `ThemeControl.spec.jsx` | El clic en el toggle ejecuta `onToggle`. |

## Archivos de prueba

- `src/components/ProductsGrid.spec.jsx`
- `src/components/ProductCard.spec.jsx`
- `src/components/LoginForm.spec.jsx`
- `src/components/ThemeControl.spec.jsx`

Las suites verifican los cuatro pilares exigidos: renderizado, props, estado y eventos. Los asserts usan Jasmine y Testing Library; no dependen de Vitest.
