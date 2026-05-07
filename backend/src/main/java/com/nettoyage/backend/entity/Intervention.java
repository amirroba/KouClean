package com.nettoyage.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Intervention {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String date;

    private String heure;

    private String statut;

    @ManyToOne
    private Site site;

    @ManyToOne
    private Agent agent;

}