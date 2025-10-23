package com.example.demo.dao;

import com.example.demo.Entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleDao extends JpaRepository<Role, Long> {

    Optional<Role> findByName(String name);

    // Check if a role with a given name exists
    Boolean existsByName(String name);
}
