package com.example.socialservices.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

@Entity
@Table(name = "demandes")
public class Demande {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private String statut = "EN_ATTENTE";

    @NotNull
    @Column(nullable = false)
    private Integer quantite;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "beneficiaire_id", nullable = false)
    private Beneficiaire beneficiaire;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "appareillage_id", nullable = false)
    private Appareillage appareillage;

    // Constructeurs
    public Demande() {
        this.date = LocalDate.now();
    }

    public Demande(Integer quantite, Beneficiaire beneficiaire, Appareillage appareillage) {
        this();
        this.quantite = quantite;
        this.beneficiaire = beneficiaire;
        this.appareillage = appareillage;
    }

    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }

    public Integer getQuantite() { return quantite; }
    public void setQuantite(Integer quantite) { this.quantite = quantite; }

    public Beneficiaire getBeneficiaire() { return beneficiaire; }
    public void setBeneficiaire(Beneficiaire beneficiaire) { this.beneficiaire = beneficiaire; }

    public Appareillage getAppareillage() { return appareillage; }
    public void setAppareillage(Appareillage appareillage) { this.appareillage = appareillage; }
}