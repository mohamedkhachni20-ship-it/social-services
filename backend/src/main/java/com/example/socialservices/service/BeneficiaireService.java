package com.example.socialservices.service;

import com.example.socialservices.entity.Beneficiaire;
import com.example.socialservices.repository.BeneficiaireRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class BeneficiaireService {

    @Autowired
    private BeneficiaireRepository beneficiaireRepository;

    public Optional<Beneficiaire> getBeneficiaireByCin(String cin) {
        return beneficiaireRepository.findByCin(cin);
    }

    public Optional<Beneficiaire> getBeneficiaireById(Long id) {
        return beneficiaireRepository.findById(id);
    }

    public Beneficiaire updateBeneficiaire(Beneficiaire beneficiaire) {
        return beneficiaireRepository.save(beneficiaire);
    }
}