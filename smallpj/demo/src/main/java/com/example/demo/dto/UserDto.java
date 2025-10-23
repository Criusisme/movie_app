package com.example.demo.dto;

import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class UserDto {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String username;
    private String status;
    private String profileImage;
    private LocalDateTime createdAt;
    private List<String> roles;


    public UserDto(Long id, String firstName, String lastName, String email,
                   String username, String status,String profileImage, LocalDateTime createdAt, List<String> roles) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.username = username;
        this.status = status;
        this.profileImage = profileImage;
        this.createdAt = createdAt;
        this.roles = roles;
    }
}