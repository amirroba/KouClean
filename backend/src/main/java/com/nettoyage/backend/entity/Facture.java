package com.nettoyage.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Facture {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double montant;

    private String date;

    @ManyToOne
    private Client client;

}