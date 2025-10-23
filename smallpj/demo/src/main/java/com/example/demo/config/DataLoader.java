package com.example.demo.config;



import com.example.demo.Entity.Role;
import com.example.demo.Entity.User;
import com.example.demo.dao.RoleDao;
import com.example.demo.dao.UserDao;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final RoleDao roleRepository;
    private final UserDao userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        System.out.println("DataLoader: Checking essential data...");

        // Create ROLE_USER if it doesn't exist
        createRoleIfNotFound("ROLE_USER");

        // Create ROLE_ADMIN if it doesn't exist
        createRoleIfNotFound("ROLE_ADMIN");

        // Create default admin user if it doesn't exist
        createAdminIfNotFound();

        System.out.println("DataLoader: Finished.");
    }

    private void createRoleIfNotFound(String roleName) {
        if (roleRepository.findByName(roleName).isEmpty()) {
            Role role = new Role(roleName);
            roleRepository.save(role);
            System.out.println("DataLoader: Created role: " + roleName);
        } else {
            System.out.println("DataLoader: Role already exists: " + roleName);
        }
    }

    private void createAdminIfNotFound() {
        String adminEmail = "admin@movieapp.com";
        String adminUsername = "admin";

        if (userRepository.findByEmail(adminEmail).isEmpty() ||
                userRepository.findByUsername(adminUsername).isEmpty()) {

            Optional<Role> adminRole = roleRepository.findByName("ROLE_ADMIN");
            Optional<Role> userRole = roleRepository.findByName("ROLE_USER");

            if (adminRole.isPresent() && userRole.isPresent()) {
                User adminUser = new User();
                adminUser.setFirstName("System");
                adminUser.setLastName("Admin");
                adminUser.setEmail(adminEmail);
                adminUser.setUsername(adminUsername);
                adminUser.setPassword(passwordEncoder.encode("admin123"));

                // Clear any existing roles and add fresh ones
                adminUser.getRoles().clear();
                adminUser.getRoles().add(adminRole.get());
                adminUser.getRoles().add(userRole.get()); // Also give user role

                userRepository.save(adminUser);
                System.out.println("DataLoader: Created default admin user (admin / admin123)");

                // Verify the user was saved
                Optional<User> savedUser = userRepository.findByUsername("admin");
                savedUser.ifPresent(user -> {
                    System.out.println("Admin user roles: " + user.getRoles());
                });
            }
        } else {
            System.out.println("DataLoader: Admin user already exists");
            // Check existing admin roles
            userRepository.findByUsername("admin").ifPresent(user -> {
                System.out.println("Existing admin roles: " + user.getRoles());
            });
        }
    }
}