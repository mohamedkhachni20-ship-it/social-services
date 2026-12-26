package com.example.socialservices.controller;

import com.example.socialservices.entity.Beneficiaire;
import com.example.socialservices.repository.BeneficiaireRepository;
import com.example.socialservices.service.FileStorageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/diagnostic")
@CrossOrigin(origins = "*")
public class FileDiagnosticController {

    @Autowired
    private BeneficiaireRepository beneficiaireRepository;

    @Autowired
    private FileStorageService fileStorageService;

    @GetMapping("/beneficiaire/{id}/files")
    public ResponseEntity<Map<String, Object>> diagnosticBeneficiaireFiles(@PathVariable Long id) {
        Map<String, Object> result = new HashMap<>();

        try {
            Beneficiaire beneficiaire = beneficiaireRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Bénéficiaire non trouvé"));

            result.put("beneficiaireId", id);
            result.put("nom", beneficiaire.getNom());
            result.put("prenom", beneficiaire.getPrenom());

            // Vérifier chaque document
            Map<String, Object> documents = new HashMap<>();

            if (beneficiaire.getCopieCin() != null) {
                documents.put("copieCin", checkDocumentStatus(beneficiaire.getCopieCin()));
            }

            if (beneficiaire.getCopieAmo() != null) {
                documents.put("copieAmo", checkDocumentStatus(beneficiaire.getCopieAmo()));
            }

            if (beneficiaire.getCopieCouvertureMedicale() != null) {
                documents.put("copieCouvertureMedicale", checkDocumentStatus(beneficiaire.getCopieCouvertureMedicale()));
            }

            if (beneficiaire.getCopieCertificatHandicape() != null) {
                documents.put("copieCertificatHandicape", checkDocumentStatus(beneficiaire.getCopieCertificatHandicape()));
            }

            result.put("documents", documents);
            return ResponseEntity.ok(result);

        } catch (Exception e) {
            result.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(result);
        }
    }

    @GetMapping("/all-missing-files")
    public ResponseEntity<Map<String, Object>> findAllMissingFiles() {
        Map<String, Object> result = new HashMap<>();
        List<Map<String, Object>> missingFiles = new ArrayList<>();

        try {
            List<Beneficiaire> beneficiaires = beneficiaireRepository.findAll();

            for (Beneficiaire beneficiaire : beneficiaires) {
                checkAndAddMissingFile(missingFiles, beneficiaire.getId(), "copieCin", beneficiaire.getCopieCin());
                checkAndAddMissingFile(missingFiles, beneficiaire.getId(), "copieAmo", beneficiaire.getCopieAmo());
                checkAndAddMissingFile(missingFiles, beneficiaire.getId(), "copieCouvertureMedicale", beneficiaire.getCopieCouvertureMedicale());
                checkAndAddMissingFile(missingFiles, beneficiaire.getId(), "copieCertificatHandicape", beneficiaire.getCopieCertificatHandicape());
            }

            result.put("totalBeneficiaires", beneficiaires.size());
            result.put("missingFiles", missingFiles);
            result.put("totalMissingFiles", missingFiles.size());

            return ResponseEntity.ok(result);

        } catch (Exception e) {
            result.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(result);
        }
    }

    private Map<String, Object> checkDocumentStatus(String filePath) {
        Map<String, Object> status = new HashMap<>();
        status.put("path", filePath);

        if (filePath == null || filePath.isEmpty()) {
            status.put("status", "NULL");
            return status;
        }

        FileStorageService.FileStatus fileStatus = fileStorageService.checkFileStatus(filePath);
        status.put("exists", fileStatus.isExists());
        status.put("readable", fileStatus.isReadable());
        status.put("absolutePath", fileStatus.getAbsolutePath());

        if (fileStatus.isExists()) {
            status.put("size", fileStatus.getSize());
            status.put("status", "OK");
        } else {
            status.put("status", "MISSING");
        }

        if (fileStatus.getError() != null) {
            status.put("error", fileStatus.getError());
        }

        return status;
    }

    private void checkAndAddMissingFile(List<Map<String, Object>> missingFiles, Long beneficiaireId, String documentType, String filePath) {
        if (filePath != null && !filePath.isEmpty()) {
            FileStorageService.FileStatus status = fileStorageService.checkFileStatus(filePath);
            if (!status.isExists()) {
                Map<String, Object> missing = new HashMap<>();
                missing.put("beneficiaireId", beneficiaireId);
                missing.put("documentType", documentType);
                missing.put("filePath", filePath);
                missing.put("absolutePath", status.getAbsolutePath());
                missingFiles.add(missing);
            }
        }
    }

    // Endpoint pour nettoyer les références de fichiers manquants
    @PostMapping("/cleanup-missing-references")
    public ResponseEntity<Map<String, Object>> cleanupMissingReferences() {
        Map<String, Object> result = new HashMap<>();
        int cleanedCount = 0;

        try {
            List<Beneficiaire> beneficiaires = beneficiaireRepository.findAll();

            for (Beneficiaire beneficiaire : beneficiaires) {
                boolean updated = false;

                if (shouldCleanField(beneficiaire.getCopieCin())) {
                    beneficiaire.setCopieCin(null);
                    updated = true;
                    cleanedCount++;
                }

                if (shouldCleanField(beneficiaire.getCopieAmo())) {
                    beneficiaire.setCopieAmo(null);
                    updated = true;
                    cleanedCount++;
                }

                if (shouldCleanField(beneficiaire.getCopieCouvertureMedicale())) {
                    beneficiaire.setCopieCouvertureMedicale(null);
                    updated = true;
                    cleanedCount++;
                }

                if (shouldCleanField(beneficiaire.getCopieCertificatHandicape())) {
                    beneficiaire.setCopieCertificatHandicape(null);
                    updated = true;
                    cleanedCount++;
                }

                if (updated) {
                    beneficiaireRepository.save(beneficiaire);
                }
            }

            result.put("success", true);
            result.put("cleanedReferences", cleanedCount);
            return ResponseEntity.ok(result);

        } catch (Exception e) {
            result.put("success", false);
            result.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(result);
        }
    }

    private boolean shouldCleanField(String filePath) {
        if (filePath == null || filePath.isEmpty()) {
            return false;
        }

        FileStorageService.FileStatus status = fileStorageService.checkFileStatus(filePath);
        return !status.isExists();
    }
}