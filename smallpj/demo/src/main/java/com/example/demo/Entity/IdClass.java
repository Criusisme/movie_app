package com.example.demo.Entity;



import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

// Using MappedSuperclass means this class is not an entity itself,
// but its fields (like 'id') will be inherited by the entities that extend it.
@MappedSuperclass
@Getter
@Setter
public abstract class IdClass {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    // Using GenerationType.IDENTITY lets the database (e.g., PostgreSQL, MySQL) handle the ID assignment.

    // You can add other common fields here later, like:
    // @CreationTimestamp
    // private LocalDateTime createdAt;
}