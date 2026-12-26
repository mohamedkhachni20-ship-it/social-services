package com.example.socialservices.service;

import com.example.socialservices.dto.LoginRequest;
import com.example.socialservices.dto.BeneficiaireRegistrationRequest;
import com.example.socialservices.entity.Admin;
import com.example.socialservices.entity.Beneficiaire;
import com.example.socialservices.entity.Utilisateur;
import com.example.socialservices.repository.AdminRepository;
import com.example.socialservices.repository.BeneficiaireRepository;
import com.example.socialservices.repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private BeneficiaireRepository beneficiaireRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public Map<String, Object> login(LoginRequest loginRequest) {
        Optional<Utilisateur> utilisateur = utilisateurRepository.findByCin(loginRequest.getCin());

        if (utilisateur.isPresent() &&
                passwordEncoder.matches(loginRequest.getMotDePasse(), utilisateur.get().getMotDePasse())) {

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("user", utilisateur.get());
            response.put("type", utilisateur.get().getType());
            return response;
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", false);
        response.put("message", "CIN ou mot de passe incorrect");
        return response;
    }

    public Map<String, Object> registerBeneficiaire(BeneficiaireRegistrationRequest request) {
        Map<String, Object> response = new HashMap<>();

        // Vérifier si le CIN existe déjà
        if (utilisateurRepository.existsByCin(request.getCin())) {
            response.put("success", false);
            response.put("message", "Ce CIN est déjà utilisé");
            return response;
        }

        // Vérifier si le téléphone existe déjà
        if (utilisateurRepository.existsByTelephone(request.getTelephone())) {
            response.put("success", false);
            response.put("message", "Ce numéro de téléphone est déjà utilisé");
            return response;
        }

        // Créer le bénéficiaire
        Beneficiaire beneficiaire = new Beneficiaire();
        beneficiaire.setNom(request.getNom());
        beneficiaire.setPrenom(request.getPrenom());
        beneficiaire.setTelephone(request.getTelephone());
        beneficiaire.setCin(request.getCin());
        beneficiaire.setMotDePasse(passwordEncoder.encode(request.getMotDePasse()));

        beneficiaire = beneficiaireRepository.save(beneficiaire);

        response.put("success", true);
        response.put("message", "Inscription réussie");
        response.put("user", beneficiaire);
        return response;
    }
}