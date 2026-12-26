package com.example.socialservices.repository;

import com.example.socialservices.entity.Appareillage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AppareillageRepository extends JpaRepository<Appareillage, Long> {
}