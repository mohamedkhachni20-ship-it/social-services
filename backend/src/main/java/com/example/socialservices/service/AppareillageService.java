package com.example.socialservices.service;

import com.example.socialservices.entity.Appareillage;
import com.example.socialservices.repository.AppareillageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AppareillageService {

    @Autowired
    private AppareillageRepository appareillageRepository;

    public List<Appareillage> getAllAppareillages() {
        return appareillageRepository.findAll();
    }

    public Optional<Appareillage> getAppareillageById(Long id) {
        return appareillageRepository.findById(id);
    }

    public Appareillage saveAppareillage(Appareillage appareillage) {
        if (appareillage.getImage() == null || appareillage.getImage().isEmpty()) {
            throw new IllegalArgumentException("L'image est obligatoire pour un appareillage");
        }
        return appareillageRepository.save(appareillage);
    }

    public Appareillage updateAppareillage(Long id, Appareillage appareillageDetails) {
        Appareillage appareillage = appareillageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appareillage non trouvé avec l'id : " + id));

        appareillage.setType(appareillageDetails.getType());
        appareillage.setDescription(appareillageDetails.getDescription());
        appareillage.setImage(appareillageDetails.getImage());
        appareillage.setQuantite(appareillageDetails.getQuantite());
        appareillage.setFournisseur(appareillageDetails.getFournisseur());

        return appareillageRepository.save(appareillage);
    }

    public void deleteAppareillage(Long id) {
        appareillageRepository.deleteById(id);
    }
}