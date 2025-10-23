package com.example.demo.controller;

import com.example.demo.Entity.Movie;
import com.example.demo.service.MovieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/movies")
@CrossOrigin(origins = "http://localhost:5173")
public class MovieController {

    @Autowired
    private MovieService movieService;

    // Windows paths for file storage
    private final String UPLOAD_DIR = "C:\\Users\\USER\\Desktop\\crud\\smallpj\\demo\\uploads\\";
    private final String IMAGES_DIR = UPLOAD_DIR + "images\\";
    private final String TRAILERS_DIR = UPLOAD_DIR + "trailers\\";
    private final String PROFILE_IMAGES_DIR = UPLOAD_DIR + "profile-images\\";

    @GetMapping
    public List<Movie> getAllMovies() {
        return movieService.getAllMovies();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('MODERATOR') or hasRole('ADMIN')")
    public Movie getMovie(@PathVariable Long id) {
        return movieService.getMovie(id);
    }

    @GetMapping("/{id}/trailer")
    @PreAuthorize("hasRole('USER') or hasRole('MODERATOR') or hasRole('ADMIN')")
    public ResponseEntity<String> getTrailerUrl(@PathVariable Long id) {
        Movie movie = movieService.getMovie(id);
        if (movie != null && movie.getTrailerUrl() != null) {
            return ResponseEntity.ok(movie.getTrailerUrl());
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Trailer not found");
    }

    @PostMapping
    @PreAuthorize("hasRole('MODERATOR') or hasRole('ADMIN')")
    public Movie addMovie(@RequestBody Movie movie) {
        return movieService.addMovie(movie);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('MODERATOR') or hasRole('ADMIN')")
    public Movie updateMovie(@PathVariable Long id, @RequestBody Movie movie) {
        return movieService.updateMovie(id, movie);
    }

    @PutMapping("/{id}/trailer")
    @PreAuthorize("hasRole('MODERATOR') or hasRole('ADMIN')")
    public ResponseEntity<Movie> updateMovieTrailer(@PathVariable Long id, @RequestBody String trailerUrl) {
        try {
            Movie movie = movieService.getMovie(id);
            movie.setTrailerUrl(trailerUrl);
            Movie updatedMovie = movieService.updateMovie(id, movie);
            return ResponseEntity.ok(updatedMovie);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteMovie(@PathVariable Long id) {
        try {
            movieService.deleteMovie(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error deleting movie");
        }
    }

    // UPLOAD TRAILER ENDPOINT
    @PostMapping("/upload-trailer")
    @PreAuthorize("hasRole('MODERATOR') or hasRole('ADMIN')")
    public ResponseEntity<?> uploadTrailer(
            @RequestParam("video") MultipartFile file,
            @RequestParam("movieId") Long movieId) {

        try {
            // Validate file
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body("File is empty");
            }

            if (!file.getContentType().startsWith("video/")) {
                return ResponseEntity.badRequest().body("Only video files are allowed");
            }

            // Create trailers directory if it doesn't exist
            Path trailerPath = Paths.get(TRAILERS_DIR);
            if (!Files.exists(trailerPath)) {
                Files.createDirectories(trailerPath);
            }

            // Generate unique filename
            String fileName = "trailer_" + movieId + "_" + System.currentTimeMillis() +
                    getFileExtension(file.getOriginalFilename());

            // Save file
            Path filePath = trailerPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            // Create accessible URL
            String fileUrl = "/uploads/trailers/" + fileName;

            // Update movie with trailer URL
            Movie movie = movieService.getMovie(movieId);
            movie.setTrailerUrl(fileUrl);
            Movie updatedMovie = movieService.updateMovie(movieId, movie);

            return ResponseEntity.ok().body(Map.of(
                    "message", "Trailer uploaded successfully",
                    "url", fileUrl
            ));

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to upload trailer: " + e.getMessage());
        }
    }

    // UPLOAD POSTER/IMAGE ENDPOINT
    @PostMapping("/upload-poster")
    @PreAuthorize("hasRole('MODERATOR') or hasRole('ADMIN')")
    public ResponseEntity<?> uploadPoster(
            @RequestParam("image") MultipartFile file,
            @RequestParam("movieId") Long movieId) {

        try {
            // Validate file
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body("File is empty");
            }

            if (!file.getContentType().startsWith("image/")) {
                return ResponseEntity.badRequest().body("Only image files are allowed");
            }

            // Create images directory if it doesn't exist
            Path imagePath = Paths.get(IMAGES_DIR);
            if (!Files.exists(imagePath)) {
                Files.createDirectories(imagePath);
            }

            // Generate unique filename
            String fileName = "poster_" + movieId + "_" + System.currentTimeMillis() +
                    getFileExtension(file.getOriginalFilename());

            // Save file
            Path filePath = imagePath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            // Create accessible URL
            String fileUrl = "/uploads/images/" + fileName;

            // Update movie with poster URL
            Movie movie = movieService.getMovie(movieId);
            movie.setPosterUrl(fileUrl);
            Movie updatedMovie = movieService.updateMovie(movieId, movie);

            return ResponseEntity.ok().body(Map.of(
                    "message", "Poster uploaded successfully",
                    "url", fileUrl
            ));

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to upload poster: " + e.getMessage());
        }
    }

    // DIRECT IMAGE ACCESS ENDPOINT (optional)
    @GetMapping("/images/{filename:.+}")
    public ResponseEntity<byte[]> getImage(@PathVariable String filename) {
        try {
            Path imagePath = Paths.get(IMAGES_DIR).resolve(filename);

            if (!Files.exists(imagePath)) {
                return ResponseEntity.notFound().build();
            }

            byte[] imageBytes = Files.readAllBytes(imagePath);
            String contentType = Files.probeContentType(imagePath);

            return ResponseEntity.ok()
                    .header("Content-Type", contentType != null ? contentType : "image/jpeg")
                    .body(imageBytes);

        } catch (IOException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // DIRECT TRAILER ACCESS ENDPOINT (optional)
    @GetMapping("/trailers/{filename:.+}")
    public ResponseEntity<byte[]> getTrailer(@PathVariable String filename) {
        try {
            Path trailerPath = Paths.get(TRAILERS_DIR).resolve(filename);

            if (!Files.exists(trailerPath)) {
                return ResponseEntity.notFound().build();
            }

            byte[] videoBytes = Files.readAllBytes(trailerPath);
            String contentType = Files.probeContentType(trailerPath);

            return ResponseEntity.ok()
                    .header("Content-Type", contentType != null ? contentType : "video/mp4")
                    .body(videoBytes);

        } catch (IOException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Add this to your MovieController
    @GetMapping("/profile-images/{filename:.+}")
    public ResponseEntity<byte[]> getProfileImage(@PathVariable String filename) {
        try {
            Path imagePath = Paths.get(PROFILE_IMAGES_DIR).resolve(filename);

            if (!Files.exists(imagePath)) {
                return ResponseEntity.notFound().build();
            }

            byte[] imageBytes = Files.readAllBytes(imagePath);
            String contentType = Files.probeContentType(imagePath);

            return ResponseEntity.ok()
                    .header("Content-Type", contentType != null ? contentType : "image/jpeg")
                    .body(imageBytes);

        } catch (IOException e) {
            return ResponseEntity.notFound().build();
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