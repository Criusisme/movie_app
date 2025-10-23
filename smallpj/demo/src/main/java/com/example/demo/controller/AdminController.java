package com.example.demo.controller;

import com.example.demo.Entity.User;
import com.example.demo.dao.UserDao;
import com.example.demo.dto.UserDto;
import com.example.demo.dto.UserDto;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class AdminController {

    private final UserDao userRepository;

    // Convert User entity to UserDTO
    private UserDto convertToDTO(User user) {
        return new UserDto(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getUsername(),
                user.getStatus(),
                user.getProfileImage(),
                user.getCreatedAt(),
                user.getRoleNames()
        );
    }

    @GetMapping("/users")
    @PreAuthorize("hasRole('ADMIN')")
    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/users/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public UserDto getUserById(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return convertToDTO(user);
    }

    @DeleteMapping("/users/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        try {
            userRepository.deleteById(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error deleting user");
        }
    }

    @PutMapping("/users/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public UserDto updateUserStatus(@PathVariable Long id, @RequestBody String status) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setStatus(status);
        User savedUser = userRepository.save(user);
        return convertToDTO(savedUser);
    }

    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getDashboardStats() {
        long totalUsers = userRepository.count();
        long activeUsers = userRepository.countByStatus("active");

        return ResponseEntity.ok().body("{\"totalUsers\": " + totalUsers + ", \"activeUsers\": " + activeUsers + "}");
    }

    @PostMapping("/users/fix")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> fixNullValues() {
        List<User> users = userRepository.findAll();

        for (User user : users) {
            if (user.getStatus() == null) {
                user.setStatus("active");
            }
            if (user.getCreatedAt() == null) {
                user.setCreatedAt(LocalDateTime.now().minusDays(1)); // Set to yesterday
            }
            userRepository.save(user);
        }

        return ResponseEntity.ok("Fixed null values for " + users.size() + " users");
    }


}