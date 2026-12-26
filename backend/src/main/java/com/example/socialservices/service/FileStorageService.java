package com.example.socialservices.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;

@Service
public class FileStorageService {

    @Value("${app.file.upload-dir:uploads}")
    private String uploadDir;

    private final List<String> ALLOWED_IMAGE_TYPES = Arrays.asList(
            "image/jpeg", "image/jpg", "image/png", "image/gif"
    );

    private final List<String> ALLOWED_DOCUMENT_TYPES = Arrays.asList(
            "application/pdf", "image/jpeg", "image/jpg", "image/png"
    );

    public String storeFile(MultipartFile file, String subDirectory) throws IOException {
        // Créer le répertoire s'il n'existe pas
        Path uploadPath = Paths.get(uploadDir, subDirectory).toAbsolutePath().normalize();
        Files.createDirectories(uploadPath);

        // Garder uniquement l'extension du fichier original
        String extension = "";
        if (file.getOriginalFilename() != null && file.getOriginalFilename().contains(".")) {
            extension = file.getOriginalFilename().substring(file.getOriginalFilename().lastIndexOf("."));
        }

        // Générer un UUID comme nom de fichier
        String uuidFileName = UUID.randomUUID() + extension;
        Path targetPath = uploadPath.resolve(uuidFileName);

        // Copier le fichier
        Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

        // Retourner le chemin relatif (ex: "beneficiaire-documents/d435496c-521a-4de1-9264-1b20d33ef227.pdf")
        return subDirectory + "/" + uuidFileName;
    }

    public void deleteFile(String filePath) throws IOException {
        if (filePath == null || filePath.isEmpty()) {
            return;
        }

        // Si le chemin commence par le répertoire d'upload, l'utiliser tel quel
        Path fileToDelete;
        if (filePath.startsWith(uploadDir)) {
            fileToDelete = Paths.get(filePath);
        } else {
            // Sinon, considérer que c'est un chemin relatif
            fileToDelete = Paths.get(uploadDir, filePath);
        }

        System.out.println("Tentative de suppression : " + fileToDelete.toAbsolutePath());

        if (Files.exists(fileToDelete)) {
            Files.delete(fileToDelete);
            System.out.println("✅ Fichier supprimé avec succès");
        } else {
            System.out.println("⚠️ Fichier non trouvé pour suppression");
        }
    }

    public boolean isValidImageFile(MultipartFile file) {
        return file != null &&
                !file.isEmpty() &&
                ALLOWED_IMAGE_TYPES.contains(file.getContentType());
    }

    public boolean isValidDocumentFile(MultipartFile file) {
        return file != null &&
                !file.isEmpty() &&
                ALLOWED_DOCUMENT_TYPES.contains(file.getContentType());
    }

    public boolean isValidFileSize(MultipartFile file, int maxSizeMB) {
        if (file == null) return false;
        long maxSizeBytes = maxSizeMB * 1024 * 1024;
        return file.getSize() <= maxSizeBytes;
    }

    private String cleanFileName(String fileName) {
        if (fileName == null) return "file";

        // Nettoyer le nom de fichier
        return fileName.replaceAll("[^a-zA-Z0-9\\.\\-_]", "_");
    }

    // Méthode pour vérifier l'état d'un fichier
    public FileStatus checkFileStatus(String filePath) {
        try {
            Path fullPath;
            if (filePath.startsWith(uploadDir)) {
                fullPath = Paths.get(filePath);
            } else {
                fullPath = Paths.get(uploadDir, filePath);
            }

            FileStatus status = new FileStatus();
            status.setFilePath(filePath);
            status.setAbsolutePath(fullPath.toAbsolutePath().toString());
            status.setExists(Files.exists(fullPath));
            status.setReadable(Files.isReadable(fullPath));
            status.setRegularFile(Files.isRegularFile(fullPath));

            if (Files.exists(fullPath)) {
                status.setSize(Files.size(fullPath));
            }

            return status;

        } catch (Exception e) {
            FileStatus status = new FileStatus();
            status.setFilePath(filePath);
            status.setError(e.getMessage());
            return status;
        }
    }

    // Classe pour l'état du fichier
    public static class FileStatus {
        private String filePath;
        private String absolutePath;
        private boolean exists;
        private boolean readable;
        private boolean regularFile;
        private long size;
        private String error;

        // Getters et setters
        public String getFilePath() { return filePath; }
        public void setFilePath(String filePath) { this.filePath = filePath; }

        public String getAbsolutePath() { return absolutePath; }
        public void setAbsolutePath(String absolutePath) { this.absolutePath = absolutePath; }

        public boolean isExists() { return exists; }
        public void setExists(boolean exists) { this.exists = exists; }

        public boolean isReadable() { return readable; }
        public void setReadable(boolean readable) { this.readable = readable; }

        public boolean isRegularFile() { return regularFile; }
        public void setRegularFile(boolean regularFile) { this.regularFile = regularFile; }

        public long getSize() { return size; }
        public void setSize(long size) { this.size = size; }

        public String getError() { return error; }
        public void setError(String error) { this.error = error; }
    }
}