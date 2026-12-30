package com.netflix.backend.security;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.netflix.backend.entity.User;
import org.junit.jupiter.api.Test;

class JwtServiceTest {

    private static final String SECRET =
            "TmV0ZmxpeEp3dFNlY3VyZUtleTIwMjZBdXRoU2VydmljZUhNQUNTSEEyNTZUb2tlbg==";

    @Test
    void generatesAndValidatesJwtToken() {
        JwtService jwtService = new JwtService(SECRET, 60_000L);
        User user = new User("Alex Doe", "alex@example.com", "hashed", "USER");
        user.setId(42L);

        String token = jwtService.generateToken(user);

        assertEquals("alex@example.com", jwtService.extractEmail(token));
        assertTrue(jwtService.isTokenValid(token, "alex@example.com"));
        assertFalse(jwtService.isTokenValid(token, "other@example.com"));
    }

    @Test
    void rejectsExpiredOrMalformedToken() {
        JwtService expiredService = new JwtService(SECRET, -1_000L);
        User user = new User("Alex Doe", "alex@example.com", "hashed", "USER");
        user.setId(7L);

        String expiredToken = expiredService.generateToken(user);

        assertFalse(expiredService.isTokenValid(expiredToken, "alex@example.com"));
        assertFalse(expiredService.isTokenValid("not.a.valid.jwt", "alex@example.com"));
    }
}
