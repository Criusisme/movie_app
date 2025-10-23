package com.example.demo.service;


import com.example.demo.dto.JwtResponse;
import com.example.demo.dto.LoginRequest;
import com.example.demo.dto.SignupRequest;
import org.springframework.http.ResponseEntity;

public interface AuthService {
    JwtResponse authenticateUser(LoginRequest loginRequest);
    ResponseEntity<?> registerUser(SignupRequest signUpRequest);


    boolean isUsernameAvailable(String username);
    boolean isEmailAvailable(String email);
    String getCurrentUsername();
}