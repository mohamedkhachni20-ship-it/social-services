package com.example.socialservices.repository;

import com.example.socialservices.entity.Demande;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface DemandeRepository extends JpaRepository<Demande, Long> {
    List<Demande> findByBeneficiaireId(Long beneficiaireId);
    List<Demande> findByStatut(String statut);
}