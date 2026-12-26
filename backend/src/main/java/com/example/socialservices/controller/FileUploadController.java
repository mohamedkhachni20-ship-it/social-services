package com.example.socialservices.controller;

import com.example.socialservices.service.FileStorageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/files")
@CrossOrigin(origins = "*")
public class FileUploadController {

    @Autowired
    private FileStorageService fileStorageService;

    @Value("${app.file.upload-dir:uploads}")
    private String uploadDir;

    // Endpoints pour servir les fichiers
    @GetMapping("/beneficiaire-documents/{subPath:.+}")
    public ResponseEntity<Resource> getBeneficiaireDocument(@PathVariable String subPath) {
        try {
            // Sécurité : vérifier que le chemin ne contient pas de traversée de répertoire
            if (subPath.contains("..")) {
                return ResponseEntity.badRequest().build();
            }

            Path filePath = Paths.get(uploadDir, "beneficiaire-documents", subPath).normalize();
            Resource resource = new UrlResource(filePath.toUri());

            if (resource.exists() && resource.isReadable()) {
                String contentType = determineContentType(subPath);
                return ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType(contentType))
                        .header(HttpHeaders.CONTENT_DISPOSITION,
                                "inline; filename=\"" + resource.getFilename() + "\"")
                        .body(resource);
            }
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
    @PostMapping("/upload")
    public ResponseEntity<Map<String, Object>> uploadFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam("type") String type) {

        Map<String, Object> response = new HashMap<>();

        try {
            // Déterminez le sous-répertoire en fonction du type
            String subDirectory = "beneficiaire-documents";

            // Stockez le fichier
            String filePath = fileStorageService.storeFile(file, subDirectory);

            response.put("success", true);
            response.put("filePath", filePath);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Erreur lors de l'upload: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @GetMapping("/appareillage-images/{fileName:.+}")
    public ResponseEntity<Resource> getAppareillageImage(@PathVariable String fileName) {
        return getFile(fileName, "appareillage-images");
    }

    @GetMapping("/evenement-images/{fileName:.+}")
    public ResponseEntity<Resource> getEvenementImage(@PathVariable String fileName) {
        return getFile(fileName, "evenement-images");
    }

    private ResponseEntity<Resource> getFile(String fileName, String subDirectory) {
        try {
            // Sécurité : vérifier que le nom de fichier est un UUID valide
            if (!fileName.matches("[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}(\\..+)?")) {
                return ResponseEntity.badRequest().build();
            }

            Path filePath = Paths.get(uploadDir, subDirectory, fileName).normalize();
            Resource resource = new UrlResource(filePath.toUri());

            if (resource.exists() && resource.isReadable()) {
                String contentType = determineContentType(fileName);
                return ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType(contentType))
                        .header(HttpHeaders.CONTENT_DISPOSITION,
                                "inline; filename=\"" + fileName + "\"")
                        .body(resource);
            }
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    private String determineContentType(String fileName) {
        try {
            // Essayer d'abord de détecter automatiquement le type MIME
            Path filePath = Paths.get(fileName);
            String detectedType = Files.probeContentType(filePath);
            if (detectedType != null) {
                return detectedType;
            }
        } catch (Exception e) {
            // Ignorer et utiliser la méthode manuelle
        }

        // Méthode manuelle basée sur l'extension
        String extension = "";
        int lastDotIndex = fileName.lastIndexOf(".");
        if (lastDotIndex > 0) {
            extension = fileName.substring(lastDotIndex + 1).toLowerCase();
        }

        switch (extension) {
            // Documents
            case "pdf":
                return "application/pdf";
            case "doc":
                return "application/msword";
            case "docx":
                return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
            case "xls":
                return "application/vnd.ms-excel";
            case "xlsx":
                return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            case "txt":
                return "text/plain";

            // Images
            case "jpg":
            case "jpeg":
                return "image/jpeg";
            case "png":
                return "image/png";
            case "gif":
                return "image/gif";
            case "bmp":
                return "image/bmp";
            case "webp":
                return "image/webp";

            // Par défaut
            default:
                return "application/octet-stream";
        }
    }

    // Méthode pour déboguer - à supprimer en production
    @GetMapping("/debug/{subDirectory}/{fileName:.+}")
    public ResponseEntity<Map<String, Object>> debugFile(
            @PathVariable String subDirectory,
            @PathVariable String fileName) {

        Map<String, Object> debug = new HashMap<>();

        try {
            Path filePath = Paths.get(uploadDir, subDirectory, fileName);
            debug.put("filePath", filePath.toString());
            debug.put("absolutePath", filePath.toAbsolutePath().toString());
            debug.put("exists", Files.exists(filePath));
            debug.put("isReadable", Files.isReadable(filePath));
            debug.put("isRegularFile", Files.isRegularFile(filePath));

            if (Files.exists(filePath)) {
                debug.put("size", Files.size(filePath));
                debug.put("contentType", determineContentType(fileName));
            }

        } catch (Exception e) {
            debug.put("error", e.getMessage());
        }

        return ResponseEntity.ok(debug);
    }

    @DeleteMapping("/delete")
    public ResponseEntity<Map<String, Object>> deleteFile(@RequestParam String filePath) {
        Map<String, Object> response = new HashMap<>();

        try {
            // Vérifier si le chemin est valide
            if (filePath == null || filePath.isEmpty() || filePath.contains("..")) {
                response.put("success", false);
                response.put("message", "Chemin de fichier invalide");
                return ResponseEntity.badRequest().body(response);
            }

            fileStorageService.deleteFile(filePath);
            response.put("success", true);
            response.put("message", "Fichier supprimé avec succès");
            return ResponseEntity.ok(response);

        } catch (IOException e) {
            response.put("success", false);
            response.put("message", "Erreur lors de la suppression: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/check/{subDirectory}/{fileName:.+}")
    public ResponseEntity<Map<String, Object>> checkFileExists(
            @PathVariable String subDirectory,
            @PathVariable String fileName) {

        Map<String, Object> response = new HashMap<>();

        try {
            Path filePath = Paths.get(uploadDir, subDirectory, fileName);
            Resource resource = new UrlResource(filePath.toUri());

            response.put("exists", resource.exists() && resource.isReadable());
            response.put("path", filePath.toString());

        } catch (IOException e) {
            response.put("exists", false);
            response.put("error", e.getMessage());
        }

        return ResponseEntity.ok(response);
    }
}