package com.tasktracker.auth_service.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.tasktracker.auth_service.entity.AppUser;
import com.tasktracker.auth_service.repository.UserRepository;
import com.tasktracker.auth_service.security.JwtUtil;

import org.springframework.security.crypto.password.PasswordEncoder;
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired private UserRepository userRepo;
    @Autowired private PasswordEncoder encoder;
    @Autowired private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody AppUser user) {
    	//String username = user.getUsername().trim().toLowerCase();
        if (userRepo.findByUsername(user.getUsername()).isPresent()) {
            return ResponseEntity.badRequest().body("User already exists");
        }
        //user.setUsername(username);
        user.setPassword(encoder.encode(user.getPassword()));
        AppUser savedUser = userRepo.save(user);

        String token = jwtUtil.generateToken(savedUser);
        return ResponseEntity.ok(Map.of(
                "token", token,
                "user", Map.of(
                    "id", savedUser.getId(),
                    "username", savedUser.getUsername()
                )
            ));
    }
    



    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AppUser user) {
    	//String username = user.getUsername().trim().toLowerCase();
        AppUser u = userRepo.findByUsername(user.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!encoder.matches(user.getPassword(), u.getPassword())) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }

        String token = jwtUtil.generateToken(u);
//        return ResponseEntity.ok(token);
        
        return ResponseEntity.ok(Map.of(
                "token", token,
                "user", Map.of(
                    "id", u.getId(),
                    "username", u.getUsername()
                )
            ));
    }
    


}