package com.tasktracker.task_service.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Base64;

import jakarta.annotation.PostConstruct;

@Component
public class JwtUtil {

    private Key key;

    @Value("${jwt.secret}")
    private String secret;

    @PostConstruct
    public void init() {
        try {
            byte[] decoded = Base64.getDecoder().decode(secret);
            key = Keys.hmacShaKeyFor(decoded);
            System.out.println("✅ [JwtUtil] Secret loaded: " + secret);
            System.out.println("✅ [JwtUtil] Decoded secret length: " + decoded.length);
        } catch (Exception e) {
            System.out.println("❌ [JwtUtil] Secret loading failed: " + e.getMessage());
        }
    }

    public Long extractUserId(String token) {
        System.out.println("🔐 [JwtUtil] extractUserId called with token: " + token);
        try {
            if (token.startsWith("Bearer ")) {
                token = token.substring(7);
            }

            Claims claims = Jwts.parserBuilder()
                    .setSigningKey(key)
                    .build()
                    .parseClaimsJws(token)
                    .getBody();

            System.out.println("✅ [JwtUtil] Claims extracted: " + claims);

            return Long.parseLong(claims.getSubject());
        } catch (Exception e) {
            System.out.println("❌ [JwtUtil] Invalid token error: " + e.getMessage());
            e.printStackTrace(); // this will print line number too
            throw new RuntimeException("Invalid token: " + e.getMessage());
        }
    }
}
