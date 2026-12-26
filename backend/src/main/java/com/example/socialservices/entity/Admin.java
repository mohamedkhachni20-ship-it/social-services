package com.example.socialservices.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "admins")
@DiscriminatorValue("ADMIN")
public class Admin extends Utilisateur {

    public Admin() {
        super();
    }

    public Admin(String nom, String prenom, String telephone, String cin, String motDePasse) {
        super(nom, prenom, telephone, cin, motDePasse);
    }
}