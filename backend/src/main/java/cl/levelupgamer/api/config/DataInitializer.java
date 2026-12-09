package cl.levelupgamer.api.config;

import cl.levelupgamer.api.model.Categoria;
import cl.levelupgamer.api.model.Producto;
import cl.levelupgamer.api.model.Usuario;
import cl.levelupgamer.api.repository.CategoriaRepository;
import cl.levelupgamer.api.repository.ProductoRepository;
import cl.levelupgamer.api.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.lang.NonNull;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.Objects;

@Component
public class DataInitializer implements CommandLineRunner {
    private final UsuarioRepository usuarioRepository;
    private final CategoriaRepository categoriaRepository;
    private final ProductoRepository productoRepository;
    private final PasswordEncoder passwordEncoder;
    private final boolean seedEnabled;

    public DataInitializer(UsuarioRepository usuarioRepository, CategoriaRepository categoriaRepository,
                           ProductoRepository productoRepository, PasswordEncoder passwordEncoder,
                           @Value("${app.seed.enabled:true}") boolean seedEnabled) {
        this.usuarioRepository = usuarioRepository;
        this.categoriaRepository = categoriaRepository;
        this.productoRepository = productoRepository;
        this.passwordEncoder = passwordEncoder;
        this.seedEnabled = seedEnabled;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (!seedEnabled) return;
        seedCategories();
        seedProducts();
        seedUsers();
    }

    private void seedCategories() {
        createCategory("Videojuegos", "Juegos digitales para PC y consolas", "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900");
        createCategory("Consolas", "Consolas y plataformas de juego", "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=900");
        createCategory("Periféricos", "Teclados, mouse, audífonos y controles", "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=900");
        createCategory("Accesorios", "Accesorios y complementos gamer", "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=900");
    }

    private void seedProducts() {
        if (productoRepository.count() > 0) return;
        Categoria games = category("Videojuegos");
        Categoria consoles = category("Consolas");
        Categoria peripherals = category("Periféricos");
        Categoria accessories = category("Accesorios");

        productoRepository.save(product("VG-PS5-001", "Ghost of Tsushima Director's Cut", "Aventura de acción para PlayStation 5.", "52990", 9, 5, false, null, games));
        productoRepository.save(product("VG-PC-002", "Cyberpunk 2077", "RPG de mundo abierto para PC.", "39990", 2, 3, false, null, games));
        productoRepository.save(product("CN-SW-003", "Nintendo Switch OLED", "Consola híbrida con pantalla OLED.", "329990", 4, 2, false, null, consoles));
        productoRepository.save(product("AC-PS5-004", "Control inalámbrico DualSense", "Control inalámbrico para PlayStation 5.", "74990", 1, 2, false, null, accessories));
        productoRepository.save(product("PF-HX-005", "HyperX Cloud Stinger 2", "Audífonos gamer con micrófono.", "59990", 12, 4, true, "49990", peripherals));
        productoRepository.save(product("VG-PC-006", "Elden Ring", "Juego de rol y acción para PC.", "45990", 15, 5, true, "37990", games));
        productoRepository.save(product("VG-FREE-007", "Apex Legends - Acceso digital", "Acceso gratuito a este juego digital.", "0", 50, 10, false, null, games));
        productoRepository.save(product("PF-KB-008", "Teclado mecánico compacto", "Teclado mecánico para escritorio gamer.", "34990", 20, 5, false, null, peripherals));
    }

    private void seedUsers() {
        createUser("111111111", "Admin", "LEVEL-UP", "admin@duoc.cl", "admin123", "ADMINISTRADOR");
        createUser("222222222", "Vendedor", "Demo", "vendedor@duoc.cl", "vend1234", "VENDEDOR");
        createUser("123456785", "Cliente", "Demo", "cliente@gmail.com", "clie1234", "CLIENTE");
    }

    private void createCategory(String nombre, String descripcion, String imagen) {
        if (categoriaRepository.existsByNombreIgnoreCase(nombre)) return;
        Categoria categoria = new Categoria();
        categoria.setNombre(nombre); categoria.setDescripcion(descripcion); categoria.setImagen(imagen);
        categoriaRepository.save(categoria);
    }

    private Categoria category(String nombre) {
        return categoriaRepository.findByNombreIgnoreCase(nombre)
                .orElseThrow(() -> new IllegalStateException("No se pudo crear categoría " + nombre));
    }

    private @NonNull Producto product(String code, String name, String description, String price, int stock, int critical,
                                      boolean offer, String offerPrice, Categoria category) {
        Producto p = new Producto();
        p.setCodigoProducto(code); p.setNombre(name); p.setDescripcion(description);
        p.setPrecio(new BigDecimal(price)); p.setStock(stock); p.setStockCritico(critical);
        p.setEnOferta(offer); p.setPrecioOferta(offerPrice == null ? null : new BigDecimal(offerPrice));
        p.setCategoria(category);
        p.setImagen(switch (category.getNombre()) {
            case "Consolas" -> "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=1000";
            case "Periféricos" -> "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=1000";
            case "Accesorios" -> "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=1000";
            default -> "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1000";
        });
        return Objects.requireNonNull(p);
    }

    private void createUser(String run, String nombre, String apellidos, String correo,
                            String password, String rol) {
        if (usuarioRepository.existsByCorreoIgnoreCase(correo)) return;
        if (usuarioRepository.existsByRunIgnoreCase(run)) return;
        Usuario user = new Usuario();
        user.setRun(run); user.setNombre(nombre); user.setApellidos(apellidos);
        user.setCorreo(correo); user.setPassword(passwordEncoder.encode(password));
        user.setRegion("Región Metropolitana de Santiago");
        user.setComuna("Santiago");
        user.setDireccion("Dirección de demostración");
        if ("cliente@gmail.com".equalsIgnoreCase(correo)) {
            user.setComuna("Providencia");
            user.setDireccion("Av. Providencia 123");
        }
        user.setRol(rol);
        usuarioRepository.save(user);
    }
}
