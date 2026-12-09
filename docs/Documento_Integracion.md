# Documento de integración — LEVEL-UP GAMER

## Componentes

- Backend: Spring Boot 3, Java 17, Spring Web, Validation, Spring Data JPA, Spring Security, JWT y MySQL.
- Frontend: React, React Router, Vite y Bootstrap 5.
- Comunicación: JSON sobre HTTP bajo el prefijo `/api/v1`; autenticación mediante `Authorization: Bearer <token>`.

## Configuración de conexión

`frontend/.env`:

```env
VITE_API_URL=http://localhost:8080/api/v1
VITE_USE_BACKEND=true
```

El cliente `src/services/api.js` incorpora el JWT en las solicitudes autenticadas. `AuthContext` persiste token y perfil en `localStorage` y utiliza `/auth/refresh` para restaurar la sesión al recargar. `CartContext` conserva los productos y el cupón en `localStorage`.

## Contratos REST utilizados por el frontend

| Recurso | Operaciones del frontend | Payload / respuesta principal |
|---|---|---|
| `/auth` | POST `/login`, POST `/register`, GET `/me`, POST `/refresh` | Inicio devuelve `token`, `tokenType`, `expiresIn`, `usuario`; registro recibe RUN, nombre, apellidos, correo, contraseña, fecha, región, comuna y dirección. |
| `/productos` | GET lista/detalle/ofertas/críticos; POST/PUT/DELETE admin | Producto con `codigoProducto`, `nombre`, `precio`, `stock`, `stockCritico`, `imagen`, `enOferta`, `precioOferta` y objeto `categoria`. CRUD recibe `categoriaId`. |
| `/categorias` | GET lista/detalle; POST/PUT/DELETE admin | `nombre`, `descripcion`, `imagen`. |
| `/usuarios` | GET lista/detalle; POST/PUT/DELETE; GET `/{id}/compras` | Usuario con `run`, `nombre`, `apellidos`, `correo`, `fechaNacimiento`, `region`, `comuna`, `direccion`, `rol`. |
| `/boletas` | POST creación; GET lista/detalle; GET `/mis-compras` | Creación recibe `calle`, `departamento`, `region`, `comuna`, `indicaciones`, `codigoCupon` e `items` con `productoId` y `cantidad`. Respuesta incluye código de orden, número, líneas, subtotal, descuento, total y estado. |

## Flujo de compra

1. El cliente agrega productos al carrito; el navegador conserva cantidades y cupón.
2. Checkout autocompleta el nombre/correo desde el perfil y la dirección disponible.
3. Frontend envía identificadores y cantidades a `POST /boletas`; no envía precios confiables.
4. Backend consulta precios, valida existencias y descuenta stock con bloqueo y transacción.
5. Backend aplica `LEVELUP10` al subtotal y devuelve la boleta. El frontend conserva el comprobante y vacía el carrito.

## Seguridad y roles

- `ADMINISTRADOR`: endpoints administrativos completos.
- `VENDEDOR`: GET de productos, listado y detalle de boletas. No accede a usuarios/categorías ni puede modificar datos.
- `CLIENTE`: catálogo público, autenticación, creación de compras e historial propio.

Las rutas frontend se protegen con `ProtectedRoute`; los permisos relevantes también se validan en el backend con Spring Security y `@PreAuthorize`.

## Prueba local

1. Ejecutar `docker compose up --build` desde la raíz.
2. Ejecutar `npm install` y `npm run dev` desde `frontend/`.
3. Abrir `http://localhost:5173`.
4. Probar Swagger en `http://localhost:8080/swagger-ui.html`.
