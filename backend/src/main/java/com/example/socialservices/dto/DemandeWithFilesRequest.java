package com.example.socialservices.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;

public class DemandeWithFilesRequest {
    // Informations personnelles
    @NotBlank
    private String email;

    @NotBlank
    private String sexe;

    @NotBlank
    private String adresse;

    @NotNull
    private LocalDate dateNaissance;

    @NotBlank
    private String typeBeneficiaire;

    @NotBlank
    private String couvertureMedicale;

    @NotBlank
    private String typeHandicape;

    // Chemins des fichiers (retournés par l'upload)
    private String copieCinPath;
    private String copieAmoPath;
    private String copieCouvertureMedicalePath;
    private String copieCertificatHandicapePath;

    // Informations appareillage
    @NotNull
    private Long appareillageId;

    @NotNull
    private Integer quantite;

    // Constructeurs
    public DemandeWithFilesRequest() {}

    // Getters et Setters
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getSexe() { return sexe; }
    public void setSexe(String sexe) { this.sexe = sexe; }

    public String getAdresse() { return adresse; }
    public void setAdresse(String adresse) { this.adresse = adresse; }

    public LocalDate getDateNaissance() { return dateNaissance; }
    public void setDateNaissance(LocalDate dateNaissance) { this.dateNaissance = dateNaissance; }

    public String getTypeBeneficiaire() { return typeBeneficiaire; }
    public void setTypeBeneficiaire(String typeBeneficiaire) { this.typeBeneficiaire = typeBeneficiaire; }

    public String getCouvertureMedicale() { return couvertureMedicale; }
    public void setCouvertureMedicale(String couvertureMedicale) { this.couvertureMedicale = couvertureMedicale; }

    public String getTypeHandicape() { return typeHandicape; }
    public void setTypeHandicape(String typeHandicape) { this.typeHandicape = typeHandicape; }

    public String getCopieCinPath() { return copieCinPath; }
    public void setCopieCinPath(String copieCinPath) { this.copieCinPath = copieCinPath; }

    public String getCopieAmoPath() { return copieAmoPath; }
    public void setCopieAmoPath(String copieAmoPath) { this.copieAmoPath = copieAmoPath; }

    public String getCopieCouvertureMedicalePath() { return copieCouvertureMedicalePath; }
    public void setCopieCouvertureMedicalePath(String copieCouvertureMedicalePath) { this.copieCouvertureMedicalePath = copieCouvertureMedicalePath; }

    public String getCopieCertificatHandicapePath() { return copieCertificatHandicapePath; }
    public void setCopieCertificatHandicapePath(String copieCertificatHandicapePath) { this.copieCertificatHandicapePath = copieCertificatHandicapePath; }

    public Long getAppareillageId() { return appareillageId; }
    public void setAppareillageId(Long appareillageId) { this.appareillageId = appareillageId; }

    public Integer getQuantite() { return quantite; }
    public void setQuantite(Integer quantite) { this.quantite = quantite; }
}