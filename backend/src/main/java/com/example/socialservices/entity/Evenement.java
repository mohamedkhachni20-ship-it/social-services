package com.example.socialservices.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

@Entity
@Table(name = "evenements")
public class Evenement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false)
    private String titre;

    @Lob
    private String description;

    @NotNull
    @Column(name = "date_debut", nullable = false)
    private LocalDate dateDebut;

    @NotNull
    @Column(name = "date_fin", nullable = false)
    private LocalDate dateFin;

    @Column(name = "nbr_beneficiaires")
    private Integer nbrBeneficiaires;

    @NotBlank(message = "L'image est obligatoire")
    private String image;

    // Constructeurs
    public Evenement() {}

    public Evenement(String titre, String description, LocalDate dateDebut, LocalDate dateFin, Integer nbrBeneficiaires, String image) {
        this.titre = titre;
        this.description = description;
        this.dateDebut = dateDebut;
        this.dateFin = dateFin;
        this.nbrBeneficiaires = nbrBeneficiaires;
        this.image = image;
    }

    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitre() { return titre; }
    public void setTitre(String titre) { this.titre = titre; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDate getDateDebut() { return dateDebut; }
    public void setDateDebut(LocalDate dateDebut) { this.dateDebut = dateDebut; }

    public LocalDate getDateFin() { return dateFin; }
    public void setDateFin(LocalDate dateFin) { this.dateFin = dateFin; }

    public Integer getNbrBeneficiaires() { return nbrBeneficiaires; }
    public void setNbrBeneficiaires(Integer nbrBeneficiaires) { this.nbrBeneficiaires = nbrBeneficiaires; }

    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }
}