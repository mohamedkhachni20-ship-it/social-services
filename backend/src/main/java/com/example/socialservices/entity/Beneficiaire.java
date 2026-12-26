package com.example.socialservices.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "beneficiaires")
@DiscriminatorValue("BENEFICIAIRE")
public class Beneficiaire extends Utilisateur {

    // Supprimer tous les champs sauf ceux requis
    @Column(name = "date_naissance")
    private LocalDate dateNaissance;

    private String email;
    private String adresse;
    private String sexe;

    @Column(name = "type_handicape")
    private String typeHandicape;

    @Column(name = "couverture_medicale")
    private String couvertureMedicale;

    @Column(name = "copie_cin")
    private String copieCin;

    @Column(name = "copie_amo")
    private String copieAmo;

    @Column(name = "copie_couverture_medicale")
    private String copieCouvertureMedicale;

    @Column(name = "copie_certificat_handicape")
    private String copieCertificatHandicape;

    @Column(name = "type_beneficiaire")
    private String typeBeneficiaire;

    @OneToMany(mappedBy = "beneficiaire", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Demande> demandes;

    // Constructeurs
    public Beneficiaire() {
        super();
    }

    public Beneficiaire(String nom, String prenom, String telephone, String cin, String motDePasse) {
        super(nom, prenom, telephone, cin, motDePasse);
    }

    // Getters et Setters
    public LocalDate getDateNaissance() { return dateNaissance; }
    public void setDateNaissance(LocalDate dateNaissance) { this.dateNaissance = dateNaissance; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getAdresse() { return adresse; }
    public void setAdresse(String adresse) { this.adresse = adresse; }

    public String getSexe() { return sexe; }
    public void setSexe(String sexe) { this.sexe = sexe; }

    public String getTypeHandicape() { return typeHandicape; }
    public void setTypeHandicape(String typeHandicape) { this.typeHandicape = typeHandicape; }

    public String getCouvertureMedicale() { return couvertureMedicale; }
    public void setCouvertureMedicale(String couvertureMedicale) { this.couvertureMedicale = couvertureMedicale; }

    public String getCopieCin() { return copieCin; }
    public void setCopieCin(String copieCin) { this.copieCin = copieCin; }

    public String getCopieAmo() { return copieAmo; }
    public void setCopieAmo(String copieAmo) { this.copieAmo = copieAmo; }

    public String getCopieCouvertureMedicale() { return copieCouvertureMedicale; }
    public void setCopieCouvertureMedicale(String copieCouvertureMedicale) { this.copieCouvertureMedicale = copieCouvertureMedicale; }

    public String getCopieCertificatHandicape() { return copieCertificatHandicape; }
    public void setCopieCertificatHandicape(String copieCertificatHandicape) { this.copieCertificatHandicape = copieCertificatHandicape; }

    public String getTypeBeneficiaire() { return typeBeneficiaire; }
    public void setTypeBeneficiaire(String typeBeneficiaire) { this.typeBeneficiaire = typeBeneficiaire; }

    public List<Demande> getDemandes() { return demandes; }
    public void setDemandes(List<Demande> demandes) { this.demandes = demandes; }
}