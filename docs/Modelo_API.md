# Modelo relacional y API — LEVEL-UP GAMER

## Entidades principales

1. **USUARIO**: RUN único, nombre, apellidos, correo único, contraseña BCrypt, fecha de nacimiento opcional, región, comuna, dirección y rol (`ADMINISTRADOR`, `VENDEDOR`, `CLIENTE`).
2. **CATEGORIA**: nombre único, descripción e imagen opcional.
3. **PRODUCTO**: código único, nombre, descripción, precio, stock, stock crítico opcional, imagen, indicador de oferta, precio de oferta y referencia a categoría.
4. **BOLETA**: código de orden, número de compra, fecha, usuario, dirección de envío, subtotal calculado, descuento, total y estado.
5. **DETALLE_BOLETA**: referencia a boleta y producto, cantidad, precio unitario y subtotal histórico.

Relaciones: una categoría tiene muchos productos; un usuario tiene muchas boletas; una boleta contiene muchos detalles; cada detalle refiere a un producto.

## Endpoints

| Método | Endpoint | Descripción | Permiso |
|---|---|---|---|
| POST | `/api/v1/auth/login` | Inicio de sesión JWT | Público
| POST | `/api/v1/auth/register` | Registro de cliente | Público
| GET | `/api/v1/auth/me` | Perfil de sesión | Autenticado, no vendedor
| POST | `/api/v1/auth/refresh` | Renovar token | Token vigente
| GET | `/api/v1/productos` | Listar / filtrar por `categoriaId` | Público
| GET | `/api/v1/productos/{id}` | Detalle de producto | Público
| GET | `/api/v1/productos/ofertas` | Productos en oferta | Público
| GET | `/api/v1/productos/criticos` | Stock crítico | ADMINISTRADOR
| POST/PUT/DELETE | `/api/v1/productos` | CRUD | ADMINISTRADOR
| GET | `/api/v1/categorias` y `/{id}` | Consultar categorías | Público, CLIENTE, ADMINISTRADOR
| POST/PUT/DELETE | `/api/v1/categorias` | CRUD | ADMINISTRADOR
| GET/POST/PUT/DELETE | `/api/v1/usuarios` | CRUD de usuarios | ADMINISTRADOR
| GET | `/api/v1/usuarios/{id}/compras` | Historial de compras | ADMINISTRADOR
| POST | `/api/v1/boletas` | Crear compra y descontar stock | CLIENTE, ADMINISTRADOR
| GET | `/api/v1/boletas` y `/{id}` | Consultar órdenes | ADMINISTRADOR, VENDEDOR
| GET | `/api/v1/boletas/mis-compras` | Compras propias | CLIENTE, ADMINISTRADOR
| GET | `/api/v1/health` | Estado de API | Público

Swagger UI: `http://localhost:8080/swagger-ui.html`.
