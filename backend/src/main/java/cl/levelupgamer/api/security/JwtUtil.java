package cl.levelupgamer.api.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Component
public class JwtUtil {
    private final SecretKey key;
    private final long expirationMs;

    public JwtUtil(@Value("${jwt.secret}") String secret,
                   @Value("${jwt.expiration-ms:28800000}") long expirationMs) {
        byte[] bytes = secret.getBytes(StandardCharsets.UTF_8);
        if (bytes.length < 32) throw new IllegalArgumentException("JWT_SECRET debe tener al menos 32 bytes");
        this.key = Keys.hmacShaKeyFor(bytes);
        this.expirationMs = expirationMs;
    }

    public String generateToken(String correo, String rol) {
        long now = System.currentTimeMillis();
        return Jwts.builder().subject(correo).claim("rol", rol)
                .issuedAt(new Date(now)).expiration(new Date(now + expirationMs)).signWith(key).compact();
    }

    public String extractCorreo(String token) { return parseClaims(token).getSubject(); }
    public String extractRol(String token) { return parseClaims(token).get("rol", String.class); }
    public boolean validateToken(String token) {
        try { parseClaims(token); return true; }
        catch (Exception exception) { return false; }
    }
    public long getExpirationSeconds() { return expirationMs / 1000; }

    private Claims parseClaims(String token) {
        return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();
    }
}
