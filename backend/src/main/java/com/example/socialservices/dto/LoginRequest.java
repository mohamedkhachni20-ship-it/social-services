package com.example.socialservices.dto;

import jakarta.validation.constraints.NotBlank;

public class LoginRequest {
    @NotBlank
    private String cin;

    @NotBlank
    private String motDePasse;

    // Constructeurs
    public LoginRequest() {}

    public LoginRequest(String cin, String motDePasse) {
        this.cin = cin;
        this.motDePasse = motDePasse;
    }

    // Getters et Setters
    public String getCin() { return cin; }
    public void setCin(String cin) { this.cin = cin; }

    public String getMotDePasse() { return motDePasse; }
    public void setMotDePasse(String motDePasse) { this.motDePasse = motDePasse; }
}