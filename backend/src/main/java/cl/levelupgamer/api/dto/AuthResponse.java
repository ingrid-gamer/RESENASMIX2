package cl.levelupgamer.api.dto;

public record AuthResponse(String token, String tokenType, long expiresIn, UsuarioDTO usuario) { }
