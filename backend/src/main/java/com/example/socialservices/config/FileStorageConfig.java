package com.example.socialservices.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class FileStorageConfig implements WebMvcConfigurer {

    @Value("${app.file.upload-dir:uploads}")
    private String uploadDir;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Ajouter les handlers pour les différents types de fichiers
        registry.addResourceHandler("/api/files/beneficiaire-documents/**")
                .addResourceLocations("file:" + uploadDir + "/beneficiaire-documents/");

        registry.addResourceHandler("/api/files/appareillage-images/**")
                .addResourceLocations("file:" + uploadDir + "/appareillage-images/");

        registry.addResourceHandler("/api/files/evenement-images/**")
                .addResourceLocations("file:" + uploadDir + "/evenement-images/");
    }
}