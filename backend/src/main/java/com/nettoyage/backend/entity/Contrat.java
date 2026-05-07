package com.nettoyage.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Contrat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String dateDebut;

    private String dateFin;

    @ManyToOne
    private Client client;

}