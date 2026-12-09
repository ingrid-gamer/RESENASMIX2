package cl.levelupgamer.api.repository;

import cl.levelupgamer.api.model.Producto;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface ProductoRepository extends JpaRepository<Producto, Long> {
    List<Producto> findByCategoriaIdOrderByNombreAsc(Long categoriaId);
    List<Producto> findByEnOfertaTrueOrderByNombreAsc();
    boolean existsByCodigoProductoIgnoreCase(String codigoProducto);
    Optional<Producto> findByCodigoProductoIgnoreCase(String codigoProducto);

    @Query("select p from Producto p where p.stockCritico is not null and p.stock <= p.stockCritico order by p.stock asc")
    List<Producto> findProductosCriticos();

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from Producto p where p.id = :id")
    Optional<Producto> findByIdForUpdate(@Param("id") Long id);
}
