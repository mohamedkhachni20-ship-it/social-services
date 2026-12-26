package com.example.socialservices.controller;

import com.example.socialservices.dto.DemandeWithFilesRequest;
import com.example.socialservices.entity.Appareillage;
import com.example.socialservices.entity.Beneficiaire;
import com.example.socialservices.entity.Demande;
import com.example.socialservices.entity.Evenement;
import com.example.socialservices.service.AppareillageService;
import com.example.socialservices.service.BeneficiaireService;
import com.example.socialservices.service.DemandeService;
import com.example.socialservices.service.FileStorageService;
import com.example.socialservices.service.EvenementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/beneficiaire")
@CrossOrigin(origins = "*")
public class BeneficiaireController {

    @Autowired
    private BeneficiaireService beneficiaireService;

    @Autowired
    private DemandeService demandeService;

    @Autowired
    private FileStorageService fileStorageService;

    @Autowired
    private AppareillageService appareillageService;

    @Autowired
    private EvenementService evenementService;

    // Profil du bénéficiaire
    @GetMapping("/{id}/profil")
    public ResponseEntity<Map<String, Object>> getProfil(@PathVariable Long id) {
        return beneficiaireService.getBeneficiaireById(id)
                .map(beneficiaire -> {
                    Map<String, Object> response = new HashMap<>();
                    response.put("cin", beneficiaire.getCin());
                    response.put("nom", beneficiaire.getNom());
                    response.put("prenom", beneficiaire.getPrenom());
                    response.put("telephone", beneficiaire.getTelephone());
                    return ResponseEntity.ok(response);
                })
                .orElse(ResponseEntity.notFound().build());
    }
    @PostMapping("/{id}/demandes-with-files")
    public ResponseEntity<Map<String, Object>> createDemandeWithFiles(
            @PathVariable Long id,
            @RequestParam("email") String email,
            @RequestParam("sexe") String sexe,
            @RequestParam("adresse") String adresse,
            @RequestParam("dateNaissance") String dateNaissanceStr,
            @RequestParam("typeBeneficiaire") String typeBeneficiaire,
            @RequestParam("couvertureMedicale") String couvertureMedicale,
            @RequestParam("typeHandicape") String typeHandicape,
            @RequestParam("appareillageId") Long appareillageId,
            @RequestParam("quantite") int quantite,
            @RequestParam("copieCin") MultipartFile copieCin,
            @RequestParam("copieAmo") MultipartFile copieAmo,
            @RequestParam("copieCouvertureMedicale") MultipartFile copieCouvertureMedicale,
            @RequestParam("copieCertificatHandicape") MultipartFile copieCertificatHandicape) {

        try {
            // Convertir la date
            LocalDate dateNaissance = LocalDate.parse(dateNaissanceStr);

            // Stocker les fichiers
            String copieCinPath = fileStorageService.storeFile(copieCin, "beneficiaire-documents");
            String copieAmoPath = fileStorageService.storeFile(copieAmo, "beneficiaire-documents");
            String couverturePath = fileStorageService.storeFile(copieCouvertureMedicale, "beneficiaire-documents");
            String certificatPath = fileStorageService.storeFile(copieCertificatHandicape, "beneficiaire-documents");

            // Créer la demande
            DemandeWithFilesRequest request = new DemandeWithFilesRequest();
            request.setEmail(email);
            request.setSexe(sexe);
            request.setAdresse(adresse);
            request.setDateNaissance(dateNaissance);
            request.setTypeBeneficiaire(typeBeneficiaire);
            request.setCouvertureMedicale(couvertureMedicale);
            request.setTypeHandicape(typeHandicape);
            request.setCopieCinPath(copieCinPath);
            request.setCopieAmoPath(copieAmoPath);
            request.setCopieCouvertureMedicalePath(couverturePath);
            request.setCopieCertificatHandicapePath(certificatPath);
            request.setAppareillageId(appareillageId);
            request.setQuantite(quantite);

            Map<String, Object> response = demandeService.createDemandeWithFiles(id, request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Erreur lors du traitement: " + e.getMessage());
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }

    @GetMapping("/{id}/documents")
    public ResponseEntity<Map<String, String>> getBeneficiaireDocuments(@PathVariable Long id) {
        return beneficiaireService.getBeneficiaireById(id)
                .map(beneficiaire -> {
                    Map<String, String> documents = new HashMap<>();
                    documents.put("copieCin", beneficiaire.getCopieCin());
                    documents.put("copieAmo", beneficiaire.getCopieAmo());
                    documents.put("copieCouvertureMedicale", beneficiaire.getCopieCouvertureMedicale());
                    documents.put("copieCertificatHandicape", beneficiaire.getCopieCertificatHandicape());
                    return ResponseEntity.ok(documents);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Voir ses demandes
    @GetMapping("/{id}/demandes")
    public ResponseEntity<List<Demande>> getMesDemandes(@PathVariable Long id) {
        return ResponseEntity.ok(demandeService.getDemandesByBeneficiaire(id));
    }

    // Voir les appareillages disponibles
    @GetMapping("/appareillages")
    public ResponseEntity<List<Appareillage>> getAppareillages() {
        return ResponseEntity.ok(appareillageService.getAllAppareillages());
    }

    // Voir les événements
    @GetMapping("/evenements")
    public ResponseEntity<List<Evenement>> getEvenements() {
        return ResponseEntity.ok(evenementService.getAllEvenements());
    }
}