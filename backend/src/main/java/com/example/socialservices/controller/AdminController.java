package com.example.socialservices.controller;

import com.example.socialservices.entity.*;
import com.example.socialservices.repository.AdminRepository;
import com.example.socialservices.repository.BeneficiaireRepository;
import com.example.socialservices.service.AppareillageService;
import com.example.socialservices.service.EvenementService;
import com.example.socialservices.service.DemandeService;
import com.example.socialservices.service.FileStorageService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.Valid;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private AppareillageService appareillageService;

    @Autowired
    private BeneficiaireRepository beneficiaireRepository;

    @Autowired
    private EvenementService evenementService;

    @Autowired
    private DemandeService demandeService;

    @Autowired
    private FileStorageService fileStorageService;

    @Autowired
    private ObjectMapper objectMapper;

    // Gestion des Appareillages
    @GetMapping("/appareillages")
    public ResponseEntity<List<Appareillage>> getAllAppareillages() {
        return ResponseEntity.ok(appareillageService.getAllAppareillages());
    }

    @GetMapping("/appareillages/{id}")
    public ResponseEntity<Appareillage> getAppareillageById(@PathVariable Long id) {
        return appareillageService.getAppareillageById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    @PostMapping("/appareillages")
    public ResponseEntity<Appareillage> createAppareillage(@Valid @RequestBody Appareillage appareillage) {
        return ResponseEntity.ok(appareillageService.saveAppareillage(appareillage));
    }


    // Ajoutez ces endpoints dans la classe AdminController
    @GetMapping("/{id}/profile")
    public ResponseEntity<Admin> getAdminProfile(@PathVariable Long id) {
        return adminRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/profile")
    public ResponseEntity<Admin> updateAdminProfile(@PathVariable Long id, @RequestBody Admin adminDetails) {
        return adminRepository.findById(id)
                .map(admin -> {
                    admin.setNom(adminDetails.getNom());
                    admin.setPrenom(adminDetails.getPrenom());
                    admin.setTelephone(adminDetails.getTelephone());
                    admin.setCin(adminDetails.getCin());
                    return ResponseEntity.ok(adminRepository.save(admin));
                })
                .orElse(ResponseEntity.notFound().build());
    }
    @PostMapping("/appareillages-with-image")
    public ResponseEntity<Map<String, Object>> createAppareillageWithImage(
            @RequestPart("appareillage") String appareillageJson,
            @RequestPart("image") MultipartFile image) {

        Map<String, Object> response = new HashMap<>();

        try {
            // Vérifier le type et la taille de l'image
            if (!fileStorageService.isValidImageFile(image)) {
                response.put("success", false);
                response.put("message", "Type d'image non supporté. Utilisez JPEG, PNG ou GIF");
                return ResponseEntity.badRequest().body(response);
            }

            if (image == null || image.isEmpty()) {
                response.put("success", false);
                response.put("message", "L'image est obligatoire");
                return ResponseEntity.badRequest().body(response);
            }

            if (!fileStorageService.isValidFileSize(image, 3)) { // 3MB max
                response.put("success", false);
                response.put("message", "La taille de l'image ne doit pas dépasser 3MB");
                return ResponseEntity.badRequest().body(response);
            }

            // Convertir le JSON en objet Appareillage
            Appareillage appareillage = objectMapper.readValue(appareillageJson, Appareillage.class);

            // Stocker l'image
            String imagePath = fileStorageService.storeFile(image, "appareillage-images");
            appareillage.setImage(imagePath);

            // Sauvegarder l'appareillage
            Appareillage savedAppareillage = appareillageService.saveAppareillage(appareillage);

            response.put("success", true);
            response.put("appareillage", savedAppareillage);
            return ResponseEntity.ok(response);

        } catch (IOException e) {
            response.put("success", false);
            response.put("message", "Erreur lors du traitement: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @PutMapping("/appareillages/{id}")
    public ResponseEntity<Appareillage> updateAppareillage(@PathVariable Long id, @Valid @RequestBody Appareillage appareillageDetails) {
        try {
            return ResponseEntity.ok(appareillageService.updateAppareillage(id, appareillageDetails));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/appareillages/{id}/with-image")
    public ResponseEntity<Map<String, Object>> updateAppareillageWithImage(
            @PathVariable Long id,
            @RequestPart("appareillage") String appareillageJson,
            @RequestPart(value = "image", required = false) MultipartFile image) {

        Map<String, Object> response = new HashMap<>();

        try {
            Appareillage appareillageDetails = objectMapper.readValue(appareillageJson, Appareillage.class);
            Appareillage existingAppareillage = appareillageService.getAppareillageById(id)
                    .orElseThrow(() -> new RuntimeException("Appareillage non trouvé"));

            // Si une nouvelle image est fournie
            if (image != null && !image.isEmpty()) {
                if (!fileStorageService.isValidImageFile(image)) {
                    response.put("success", false);
                    response.put("message", "Type d'image non supporté");
                    return ResponseEntity.badRequest().body(response);
                }

                // Supprimer l'ancienne image si elle existe
                if (existingAppareillage.getImage() != null) {
                    fileStorageService.deleteFile(existingAppareillage.getImage());
                }

                // Stocker la nouvelle image
                String imagePath = fileStorageService.storeFile(image, "appareillage-images");
                appareillageDetails.setImage(imagePath);
            } else {
                // Conserver l'image existante si aucune nouvelle image n'est fournie
                appareillageDetails.setImage(existingAppareillage.getImage());
            }

            Appareillage updatedAppareillage = appareillageService.updateAppareillage(id, appareillageDetails);

            response.put("success", true);
            response.put("appareillage", updatedAppareillage);
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Erreur lors de la mise à jour: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @DeleteMapping("/appareillages/{id}")
    public ResponseEntity<?> deleteAppareillage(@PathVariable Long id) {
        try {
            // Supprimer l'image associée si elle existe
            Appareillage appareillage = appareillageService.getAppareillageById(id)
                    .orElseThrow(() -> new RuntimeException("Appareillage non trouvé"));

            if (appareillage.getImage() != null) {
                fileStorageService.deleteFile(appareillage.getImage());
            }

            appareillageService.deleteAppareillage(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Gestion des Événements
    @GetMapping("/evenements")
    public ResponseEntity<List<Evenement>> getAllEvenements() {
        return ResponseEntity.ok(evenementService.getAllEvenements());
    }

    @GetMapping("/evenements/{id}")
    public ResponseEntity<Evenement> getEvenementById(@PathVariable Long id) {
        return evenementService.getEvenementById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/evenements")
    public ResponseEntity<Evenement> createEvenement(@Valid @RequestBody Evenement evenement) {
        return ResponseEntity.ok(evenementService.saveEvenement(evenement));
    }

    @PostMapping("/evenements-with-image")
    public ResponseEntity<Map<String, Object>> createEvenementWithImage(
            @RequestPart("evenement") String evenementJson,
            @RequestPart("image") MultipartFile image) {

        Map<String, Object> response = new HashMap<>();

        try {
            // Vérifier le type et la taille de l'image
            if (!fileStorageService.isValidImageFile(image)) {
                response.put("success", false);
                response.put("message", "Type d'image non supporté. Utilisez JPEG, PNG ou GIF");
                return ResponseEntity.badRequest().body(response);
            }
            if (image == null || image.isEmpty()) {
                response.put("success", false);
                response.put("message", "L'image est obligatoire");
                return ResponseEntity.badRequest().body(response);
            }

            if (!fileStorageService.isValidFileSize(image, 3)) { // 3MB max
                response.put("success", false);
                response.put("message", "La taille de l'image ne doit pas dépasser 3MB");
                return ResponseEntity.badRequest().body(response);
            }

            // Convertir le JSON en objet Evenement
            Evenement evenement = objectMapper.readValue(evenementJson, Evenement.class);

            // Stocker l'image
            String imagePath = fileStorageService.storeFile(image, "evenement-images");
            evenement.setImage(imagePath);

            // Sauvegarder l'événement
            Evenement savedEvenement = evenementService.saveEvenement(evenement);

            response.put("success", true);
            response.put("evenement", savedEvenement);
            return ResponseEntity.ok(response);

        } catch (IOException e) {
            response.put("success", false);
            response.put("message", "Erreur lors du traitement: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @PutMapping("/evenements/{id}")
    public ResponseEntity<Evenement> updateEvenement(@PathVariable Long id, @Valid @RequestBody Evenement evenementDetails) {
        try {
            return ResponseEntity.ok(evenementService.updateEvenement(id, evenementDetails));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/evenements/{id}/with-image")
    public ResponseEntity<Map<String, Object>> updateEvenementWithImage(
            @PathVariable Long id,
            @RequestPart("evenement") String evenementJson,
            @RequestPart(value = "image", required = false) MultipartFile image) {

        Map<String, Object> response = new HashMap<>();

        try {
            Evenement evenementDetails = objectMapper.readValue(evenementJson, Evenement.class);
            Evenement existingEvenement = evenementService.getEvenementById(id)
                    .orElseThrow(() -> new RuntimeException("Événement non trouvé"));

            // Si une nouvelle image est fournie
            if (image != null && !image.isEmpty()) {
                if (!fileStorageService.isValidImageFile(image)) {
                    response.put("success", false);
                    response.put("message", "Type d'image non supporté");
                    return ResponseEntity.badRequest().body(response);
                }

                // Supprimer l'ancienne image si elle existe
                if (existingEvenement.getImage() != null) {
                    fileStorageService.deleteFile(existingEvenement.getImage());
                }

                // Stocker la nouvelle image
                String imagePath = fileStorageService.storeFile(image, "evenement-images");
                evenementDetails.setImage(imagePath);
            } else {
                // Conserver l'image existante si aucune nouvelle image n'est fournie
                evenementDetails.setImage(existingEvenement.getImage());
            }

            Evenement updatedEvenement = evenementService.updateEvenement(id, evenementDetails);

            response.put("success", true);
            response.put("evenement", updatedEvenement);
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Erreur lors de la mise à jour: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/beneficiaires/{id}/documents")
    public ResponseEntity<Map<String, String>> getBeneficiaireDocuments(@PathVariable Long id) {
        Beneficiaire beneficiaire = beneficiaireRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Bénéficiaire non trouvé"));

        Map<String, String> documents = new HashMap<>();
        documents.put("copieCin", beneficiaire.getCopieCin());
        documents.put("copieAmo", beneficiaire.getCopieAmo());
        documents.put("copieCouvertureMedicale", beneficiaire.getCopieCouvertureMedicale());
        documents.put("copieCertificatHandicape", beneficiaire.getCopieCertificatHandicape());

        return ResponseEntity.ok(documents);
    }

    @DeleteMapping("/evenements/{id}")
    public ResponseEntity<?> deleteEvenement(@PathVariable Long id) {
        try {
            // Supprimer l'image associée si elle existe
            Evenement evenement = evenementService.getEvenementById(id)
                    .orElseThrow(() -> new RuntimeException("Événement non trouvé"));

            if (evenement.getImage() != null) {
                fileStorageService.deleteFile(evenement.getImage());
            }

            evenementService.deleteEvenement(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Gestion des Demandes
    @GetMapping("/demandes")
    public ResponseEntity<List<Demande>> getAllDemandes() {
        return ResponseEntity.ok(demandeService.getAllDemandes());
    }

    @GetMapping("/demandes/statut/{statut}")
    public ResponseEntity<List<Demande>> getDemandesByStatut(@PathVariable String statut) {
        return ResponseEntity.ok(demandeService.getDemandesByStatut(statut));
    }

    @PutMapping("/demandes/{id}/statut")
    public ResponseEntity<Map<String, Object>> updateDemandeStatut(@PathVariable Long id, @RequestBody Map<String, String> request) {
        String statut = request.get("statut");
        Map<String, Object> response = demandeService.updateDemandeStatut(id, statut);
        if ((Boolean) response.get("success")) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }

}