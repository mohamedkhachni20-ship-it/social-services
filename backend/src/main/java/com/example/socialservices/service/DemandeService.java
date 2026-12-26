package com.example.socialservices.service;

import com.example.socialservices.dto.DemandeWithFilesRequest;
import com.example.socialservices.entity.Appareillage;
import com.example.socialservices.entity.Beneficiaire;
import com.example.socialservices.entity.Demande;
import com.example.socialservices.repository.AppareillageRepository;
import com.example.socialservices.repository.BeneficiaireRepository;
import com.example.socialservices.repository.DemandeRepository;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class DemandeService {

    @Autowired
    private DemandeRepository demandeRepository;

    @Autowired
    private BeneficiaireRepository beneficiaireRepository;

    @Autowired
    private AppareillageRepository appareillageRepository;

    public List<Demande> getAllDemandes() {
        return demandeRepository.findAll();
    }

    public List<Demande> getDemandesByBeneficiaire(Long beneficiaireId) {
        return demandeRepository.findByBeneficiaireId(beneficiaireId);
    }

    public List<Demande> getDemandesByStatut(String statut) {
        return demandeRepository.findByStatut(statut);
    }

    public Optional<Demande> getDemandeById(Long id) {
        return demandeRepository.findById(id);
    }

    public Map<String, Object> createDemandeWithFiles(
            Long beneficiaireId,
            DemandeWithFilesRequest request) {

        Map<String, Object> response = new HashMap<>();

        try {
            // Récupération du bénéficiaire
            Beneficiaire beneficiaire = beneficiaireRepository.findById(beneficiaireId)
                    .orElseThrow(() ->
                            new RuntimeException("Bénéficiaire non trouvé"));

            // Récupération de l'appareillage
            Appareillage appareillage = appareillageRepository
                    .findById(request.getAppareillageId())
                    .orElseThrow(() ->
                            new RuntimeException("Appareillage non trouvé"));

            // Vérification de la quantité disponible
            if (appareillage.getQuantite() < request.getQuantite()) {
                response.put("success", false);
                response.put("message", "Quantité demandée non disponible");
                return response;
            }

            // Vérification des documents obligatoires
            if (request.getCopieCinPath() == null ||
                    request.getCopieCinPath().isEmpty() ||
                    request.getCopieAmoPath() == null ||
                    request.getCopieAmoPath().isEmpty() ||
                    request.getCopieCouvertureMedicalePath() == null ||
                    request.getCopieCouvertureMedicalePath().isEmpty() ||
                    request.getCopieCertificatHandicapePath() == null ||
                    request.getCopieCertificatHandicapePath().isEmpty()) {

                response.put("success", false);
                response.put("message",
                        "Tous les documents sont obligatoires");
                return response;
            }

            // Mise à jour des informations du bénéficiaire
            beneficiaire.setEmail(request.getEmail());
            beneficiaire.setSexe(request.getSexe());
            beneficiaire.setAdresse(request.getAdresse());
            beneficiaire.setDateNaissance(request.getDateNaissance());
            beneficiaire.setTypeBeneficiaire(request.getTypeBeneficiaire());
            beneficiaire.setCouvertureMedicale(
                    request.getCouvertureMedicale());
            beneficiaire.setTypeHandicape(
                    request.getTypeHandicape());

            beneficiaire.setCopieCin(
                    request.getCopieCinPath());
            beneficiaire.setCopieAmo(
                    request.getCopieAmoPath());
            beneficiaire.setCopieCouvertureMedicale(
                    request.getCopieCouvertureMedicalePath());
            beneficiaire.setCopieCertificatHandicape(
                    request.getCopieCertificatHandicapePath());

            beneficiaireRepository.save(beneficiaire);

            // Création de la demande
            Demande demande = new Demande();
            demande.setQuantite(request.getQuantite());
            demande.setBeneficiaire(beneficiaire);
            demande.setAppareillage(appareillage);
            demande.setStatut("EN_ATTENTE");

            demande = demandeRepository.save(demande);

            response.put("success", true);
            response.put("message", "Demande créée avec succès");
            response.put("demande", demande);

        } catch (Exception e) {
            response.put("success", false);
            response.put("message",
                    "Erreur lors de la création de la demande : "
                            + e.getMessage());
        }

        return response;
    }

    @Transactional
    public Map<String, Object> updateDemandeStatut(
            Long demandeId,
            String newStatus) {

        Map<String, Object> response = new HashMap<>();

        try {
            Demande demande = demandeRepository.findById(demandeId)
                    .orElseThrow(() ->
                            new RuntimeException("Demande non trouvée"));

            demande.setStatut(newStatus);

            demandeRepository.save(demande);

            response.put("success", true);
            response.put("message",
                    "Statut de la demande mis à jour avec succès");
            response.put("demande", demande);

        } catch (Exception e) {
            response.put("success", false);
            response.put("message",
                    "Erreur lors de la mise à jour du statut : "
                            + e.getMessage());
        }

        return response;
    }
}