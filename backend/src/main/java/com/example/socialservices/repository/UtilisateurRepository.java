package com.example.socialservices.repository;

import com.example.socialservices.entity.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> {
    Optional<Utilisateur> findByCin(String cin);
    boolean existsByCin(String cin);
    boolean existsByTelephone(String telephone);
}