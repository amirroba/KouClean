package com.nettoyage.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Site {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;

    private String adresse;

    @ManyToOne
    private Client client;

}