package com.example.demo.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;
import java.util.List;
import java.util.stream.Collectors;

@Table(name = "users")
@Entity
@Getter
@Setter
@NoArgsConstructor
public class User extends IdClass {

    private String firstName;
    private String lastName;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    @JsonIgnore
    private String password;

    private String status = "active";

    private LocalDateTime createdAt = LocalDateTime.now();

    private String profileImage;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(name = "user_roles",
            joinColumns = @JoinColumn(name = "user_id"),
            inverseJoinColumns = @JoinColumn(name = "role_id"))
    private Set<Role> roles = new HashSet<>();

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (status == null) {
            status = "active";
        }
    }

    // Fixed getRoleNames method
    public List<String> getRoleNames() {
        return roles.stream()
                .map(role -> role.getName()) // Make sure Role has getName() method
                .collect(Collectors.toList());
    }

    // Helper method to check if user has admin role
    public boolean isAdmin() {
        return roles.stream()
                .anyMatch(role -> role.getName().equals("ROLE_ADMIN"));
    }

    public void addRole(Role role) {
        this.roles.add(role);
        if (role.getUsers() != null) {
            role.getUsers().add(this);
        }
    }

    // Constructor
    public User(String firstName, String lastName, String email, String username, String password) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.username = username;
        this.password = password;
        this.status = "active";
        this.createdAt = LocalDateTime.now();
    }
}