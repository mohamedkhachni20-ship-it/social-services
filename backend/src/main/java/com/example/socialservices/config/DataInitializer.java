package com.example.socialservices.config;

import com.example.socialservices.entity.Admin;
import com.example.socialservices.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        String cin = System.getenv("ADMIN_CIN");
        String password = System.getenv("ADMIN_PASSWORD");
        String phone = System.getenv("ADMIN_PHONE");
        if (cin == null || cin.isBlank() || password == null || password.isBlank()
                || phone == null || phone.isBlank()) return;

        if (adminRepository.count() == 0) {
            Admin admin = new Admin("Admin", "Système", phone, cin, passwordEncoder.encode(password));
            adminRepository.save(admin);
        }
    }
}
