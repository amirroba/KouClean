package com.nettoyage.backend.controller;

import com.nettoyage.backend.security.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    private final JwtUtil jwtUtil;

    // Identifiants admin (à déplacer dans application.properties ou BDD)
    private static final String ADMIN_EMAIL    = "admin@kouclean.com";
    private static final String ADMIN_PASSWORD = "admin123";

    public AuthController(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String email    = body.get("email");
        String password = body.get("password");

        if (ADMIN_EMAIL.equals(email) && ADMIN_PASSWORD.equals(password)) {
            String token = jwtUtil.generateToken(email);
            return ResponseEntity.ok(Map.of(
                "token", token,
                "role",  "admin",
                "email", email
            ));
        }
        return ResponseEntity.status(401).body(Map.of("error", "Identifiants incorrects"));
    }

    @GetMapping("/verify")
    public ResponseEntity<?> verify(@RequestHeader("Authorization") String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            if (jwtUtil.validateToken(token)) {
                return ResponseEntity.ok(Map.of("valid", true, "user", jwtUtil.extractUsername(token)));
            }
        }
        return ResponseEntity.status(401).body(Map.of("valid", false));
    }
}
