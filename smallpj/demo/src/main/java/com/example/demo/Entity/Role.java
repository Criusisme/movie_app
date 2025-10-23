package com.example.demo.Entity;




import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "roles") // Explicitly names the table 'roles'
@Getter
@Setter
@NoArgsConstructor
public class Role extends IdClass { // Inherits the 'id' field from IdClass

    // This will store values like "ROLE_USER", "ROLE_ADMIN"
    @Column(unique = true, nullable = false, length = 20)
    private String name;

    // This is the other side of the Many-to-Many relationship with User.
    // It's helpful for bidirectional mapping but is not strictly necessary for basic functionality.
    // 'mappedBy' refers to the 'roles' field in the User class.
    @ManyToMany(mappedBy = "roles")
    @JsonIgnore
    private Set<User> users = new HashSet<>();

    // Convenience constructor
    public Role(String name) {
        this.name = name;
    }

    // Optional: Override toString() for easier debugging
    @Override
    public String toString() {
        return this.name;
    }
}