# Revisión técnica — LEVEL-UP GAMER

## Alcance entregado

- [x] Backend Spring Boot 3 / Java 17 con arquitectura por capas, cinco entidades relacionales, DTO, repositorios, servicios y controladores REST `/api/v1`.
- [x] JWT Bearer, BCrypt, CORS, Swagger y restricciones de autorización por rol en backend.
- [x] Compra transaccional con bloqueo de productos, validación de stock y descuento `LEVELUP10` calculado por servidor.
- [x] Datos semilla de categorías, productos y cuentas de demostración.
- [x] Frontend React + Vite + Bootstrap 5 con paleta de nueve colores y modo Light/Dark persistido.
- [x] Cliente REST, contexto de autenticación, contexto de carrito, datos simulados y validadores centralizados.
- [x] Vistas públicas, catálogo, categorías, ofertas, blog, contacto, autenticación y flujo de compra.
- [x] Panel administrativo completo y panel vendedor de solo lectura con rutas protegidas.
- [x] Jasmine + Karma + Webpack + Babel y suites `.spec.jsx` para renderizado, props, estado y eventos.
- [x] Documentación de ejecución, integración, API y cobertura de pruebas.

## Comprobaciones estáticas realizadas en el entorno de preparación

- [x] Sintaxis de los 47 archivos JavaScript/JSX del frontend: sin errores de parseo.
- [x] Importaciones relativas del frontend: sin rutas ni exports relativos faltantes.
- [x] `.env`, `.env.example` y `package.json` revisados para la API `/api/v1` y las dependencias de Karma.
- [x] ZIP final: estructura e integridad verificadas al empaquetar.

## Verificaciones pendientes en el equipo local

No se ejecutó una compilación Maven, Vite ni Karma en este entorno: no hay Maven instalado, no hay dependencias `node_modules`, la versión Node disponible es inferior a la declarada por el proyecto y el entorno no puede descargar dependencias externas. Esto no equivale a una compilación exitosa.

En Windows/VS Code con JDK 17 y Node 24.15.0 o superior, ejecutar:

```powershell
# Terminal 1, raíz del proyecto
docker compose up --build

# Terminal 2, carpeta frontend
cd frontend
npm install
npm run build
npm run test:karma
```

Después probar las cuentas de demostración y las restricciones de los tres roles desde la aplicación y Swagger. Revisar `README.md` para los comandos completos.

## Alcance de integración externa

El checkout es una simulación académica que registra la boleta y descuenta stock; no se integra una pasarela de pago real. El botón de correo usa `mailto:` y los formularios de contacto/newsletter presentan confirmación local, sin un servicio remoto de mensajería.
