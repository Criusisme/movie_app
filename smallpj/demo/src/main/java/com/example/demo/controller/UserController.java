package com.example.demo.controller;

import com.example.demo.Entity.User;
import com.example.demo.dao.UserDao;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserDao userDao;
    private final String UPLOAD_DIR = "C:\\Users\\USER\\Desktop\\crud\\smallpj\\demo\\uploads\\";
    private final String PROFILE_IMAGES_DIR = UPLOAD_DIR + "profile-images\\";

    @PostMapping("/upload-profile-image")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> uploadProfileImage(
            @RequestParam("image") MultipartFile file,
            Authentication authentication) {

        try {
            // Get current user
            String username = authentication.getName();
            Optional<User> userOptional = userDao.findByUsername(username);

            if (userOptional.isEmpty()) {
                return ResponseEntity.status(404).body(Map.of("error", "User not found"));
            }

            User user = userOptional.get();

            // Validate file
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "File is empty"));
            }

            if (!file.getContentType().startsWith("image/")) {
                return ResponseEntity.badRequest().body(Map.of("error", "Only image files are allowed"));
            }

            // Create directory if it doesn't exist
            Path imagePath = Paths.get(PROFILE_IMAGES_DIR);
            if (!Files.exists(imagePath)) {
                Files.createDirectories(imagePath);
            }

            // Generate unique filename
            String fileName = "profile_" + user.getId() + "_" + System.currentTimeMillis() +
                    getFileExtension(file.getOriginalFilename());

            // Save file
            Path filePath = imagePath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            // Create accessible URL
            String fileUrl = "/uploads/profile-images/" + fileName;

            // Update user with profile image URL
            user.setProfileImage(fileUrl);
            userDao.save(user);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Profile image uploaded successfully");
            response.put("url", fileUrl);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to upload profile image: " + e.getMessage()));
        }
    }

    @DeleteMapping("/remove-profile-image")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> removeProfileImage(Authentication authentication) {
        try {
            String username = authentication.getName();
            Optional<User> userOptional = userDao.findByUsername(username);

            if (userOptional.isEmpty()) {
                return ResponseEntity.status(404).body(Map.of("error", "User not found"));
            }

            User user = userOptional.get();

            user.setProfileImage(null);
            userDao.save(user);

            return ResponseEntity.ok(Map.of("message", "Profile image removed successfully"));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to remove profile image"));
        }
    }

    // Helper method for file extension
    private String getFileExtension(String fileName) {
        int lastIndex = fileName.lastIndexOf(".");
        if (lastIndex == -1) {
            return "";
        }
        return fileName.substring(lastIndex);
    }
}