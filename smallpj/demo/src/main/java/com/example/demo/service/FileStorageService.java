//package com.example.demo.service;
//
//import org.springframework.beans.factory.annotation.Value;
//import org.springframework.stereotype.Service;
//
//@Service
//public class FileStorageService {
//
//    @Value("${file.upload-dir}")
//    private String uploadDir;
//
//    public String storeFile(MultartFile file, String fileName) throws IOException {
//        Path uploadPath = Paths.get(uploadDir);
//
//        if (!Files.exists(uploadPath)) {
//            Files.createDirectories(uploadPath);
//        }
//
//        Path filePath = uploadPath.resolve(fileName);
//        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
//
//        // Return accessible URL
//        return "/uploads/" + fileName; // Or your CDN URL
//    }
//}