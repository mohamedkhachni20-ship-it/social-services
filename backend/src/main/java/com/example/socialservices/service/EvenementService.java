package com.example.socialservices.service;

import com.example.socialservices.entity.Evenement;
import com.example.socialservices.repository.EvenementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EvenementService {

    @Autowired
    private EvenementRepository evenementRepository;

    public List<Evenement> getAllEvenements() {
        return evenementRepository.findAll();
    }

    public Optional<Evenement> getEvenementById(Long id) {
        return evenementRepository.findById(id);
    }

    public Evenement saveEvenement(Evenement evenement) {
        if (evenement.getImage() == null || evenement.getImage().isEmpty()) {
            throw new IllegalArgumentException("L'image est obligatoire pour un événement");
        }
        return evenementRepository.save(evenement);
    }

    public Evenement updateEvenement(Long id, Evenement evenementDetails) {
        Evenement evenement = evenementRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Événement non trouvé avec l'id : " + id));

        evenement.setTitre(evenementDetails.getTitre());
        evenement.setDescription(evenementDetails.getDescription());
        evenement.setDateDebut(evenementDetails.getDateDebut());
        evenement.setDateFin(evenementDetails.getDateFin());
        evenement.setNbrBeneficiaires(evenementDetails.getNbrBeneficiaires());
        evenement.setImage(evenementDetails.getImage());

        return evenementRepository.save(evenement);
    }

    public void deleteEvenement(Long id) {
        evenementRepository.deleteById(id);
    }
}