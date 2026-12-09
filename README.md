# LEVEL-UP GAMER — Proyecto Fullstack DSY1104

Tienda web académica para videojuegos digitales, consolas, periféricos y accesorios gamer. El proyecto incluye API REST con Spring Boot 3 / Java 17 y frontend React + Vite + Bootstrap 5.

## Estructura

```text
LEVEL-UP-GAMER/
├── backend/                 API Spring Boot, JWT, JPA, MySQL/H2
├── frontend/                React, Vite, Bootstrap 5, Jasmine/Karma
├── docs/                    Modelo de datos, API e integración
├── docker-compose.yml       MySQL + backend
└── README.md
```

## Requisitos locales

- Docker Desktop con Docker Compose (opción recomendada para levantar MySQL y backend).
- Node.js **24.15.0** o superior y npm.
- Google Chrome instalado para ejecutar Karma en `ChromeHeadless`.
- VS Code recomendado para abrir la carpeta raíz.

## 1. Iniciar backend y base de datos

Abre una terminal en la carpeta raíz del proyecto y ejecuta:

```bash
docker compose up --build
```

La primera ejecución construye el backend y descarga MySQL. Los servicios quedan disponibles en:

- API: `http://localhost:8080`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- MySQL desde el equipo local: `localhost:3307` (usuario `root`, clave local `root`, base `levelup_gamer`).

Para detener los contenedores:

```bash
docker compose down
```

Para borrar también los datos persistidos de MySQL (acción irreversible):

```bash
docker compose down -v
```

### Alternativa: ejecutar solamente el backend desde VS Code en Windows

Si ya tienes MySQL instalado localmente en el puerto `3306`, abre una segunda terminal:

```powershell
cd backend
$env:SPRING_DATASOURCE_URL="jdbc:mysql://localhost:3306/levelup_gamer?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:SPRING_DATASOURCE_USERNAME="root"
$env:SPRING_DATASOURCE_PASSWORD="TU_CLAVE_MYSQL"
$env:JWT_SECRET="reemplaza-por-una-clave-aleatoria-de-al-menos-32-bytes"
.\mvnw.cmd spring-boot:run
```

Para usar el perfil H2 en memoria, desde `backend/` ejecuta:

```powershell
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=h2"
```

H2 es temporal: sus datos se pierden al detener la aplicación.

## 2. Instalar y levantar frontend

Con backend iniciado, abre otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite sirve la aplicación en `http://localhost:5173`.

La configuración incluida en `frontend/.env` apunta al backend real:

```env
VITE_API_URL=http://localhost:8080/api/v1
VITE_USE_BACKEND=true
```

`VITE_USE_BACKEND=false` permite activar el respaldo simulado en `src/data/mockDatabase.js`. No es necesario modificarlo para el funcionamiento normal con backend.

## 3. Cuentas de demostración

El `DataInitializer` crea estas cuentas en una base nueva. Las claves se almacenan con BCrypt.

| Rol | Correo | Contraseña |
|---|---|---|
| ADMINISTRADOR | `admin@duoc.cl` | `admin123` |
| VENDEDOR | `vendedor@duoc.cl` | `vend1234` |
| CLIENTE | `cliente@gmail.com` | `clie1234` |

Son credenciales académicas de demostración. Sustitúyelas y cambia `JWT_SECRET` antes de publicar el sistema.

## 4. Roles y rutas principales

- **Público / cliente:** catálogo, detalle, categorías, ofertas, nosotros, blog, contacto, registro, login y carrito.
- **Cliente autenticado:** checkout, creación de boleta, historial propio y perfil.
- **Administrador:** `/admin` — dashboard, productos, stock crítico, categorías, usuarios, historial de compras, órdenes/boletas, reportes, perfil y paleta de marca.
- **Vendedor:** `/vendedor/productos` y `/vendedor/ordenes`, ambos con vistas de solo lectura. La restricción se aplica también en Spring Security, no solo en la navegación.

La API está versionada bajo `/api/v1`. Los endpoints y el modelo se describen en `docs/Modelo_API.md` y `docs/Documento_Integracion.md`.

## 5. Pruebas Jasmine + Karma

Desde `frontend/`:

```bash
npm install
npm run test:karma
```

Karma procesa `src/**/*.spec.jsx` con Webpack y Babel (`@babel/preset-env`, `@babel/preset-react`) y ejecuta Jasmine en Chrome Headless. Es necesario tener Google Chrome instalado.

Pilares cubiertos: renderizado, props, estado y eventos. El detalle está en `frontend/docs/Cobertura_Testing.md`.

## 6. Compilación frontend

Desde `frontend/`:

```bash
npm run build
npm run preview
```

## 7. Reglas de compra y alcance de pago

El servidor vuelve a calcular los precios, valida stock, bloquea registros de producto y descuenta inventario dentro de una transacción. El cupón `LEVELUP10` aplica 10% de descuento y el backend valida el cupón antes de calcular el total.

**Alcance académico:** el checkout registra una boleta como compra exitosa, pero no se conecta a una pasarela externa (Webpay, Mercado Pago u otra). El botón de envío de boleta abre el cliente de correo mediante `mailto:`; no existe un servidor de correo transaccional. El formulario de contacto y la newsletter muestran confirmación local y no almacenan mensajes en un servicio remoto.

## 8. Modelo relacional

Hibernate gestiona las cinco tablas principales: `USUARIO`, `BOLETA`, `DETALLE_BOLETA`, `PRODUCTO` y `CATEGORIA`. Utiliza una base independiente `levelup_gamer`; no reutilices la base antigua de RESENASMIX2.

## 9. Comprobaciones de entrega

Antes de presentar, verifica en tu equipo:

1. `docker compose up --build` termina y el backend responde en `/api/v1/health`.
2. Swagger abre en `/swagger-ui.html` y acepta Bearer JWT.
3. Las tres cuentas de prueba pueden iniciar sesión.
4. La tienda carga productos y categorías y mantiene sesión/carrito después de F5.
5. El vendedor solo puede consultar productos y órdenes.
6. El administrador puede crear/editar productos, categorías y usuarios.
7. Una compra descuenta stock y genera una boleta; prueba también una cantidad superior al stock.
8. `npm run test:karma` y `npm run build` terminan sin errores.
