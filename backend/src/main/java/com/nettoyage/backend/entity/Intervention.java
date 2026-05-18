package com.nettoyage.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class Intervention {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private LocalDate date;
    private String heure;
    private String statut;
    private String description;
    private String photoAvant;
    private String photoApres;

    @ManyToOne
    private Site site;

    @ManyToOne
    private Agent agent;

    public Intervention() {}
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    public String getHeure() { return heure; }
    public void setHeure(String heure) { this.heure = heure; }
    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getPhotoAvant() { return photoAvant; }
    public void setPhotoAvant(String photoAvant) { this.photoAvant = photoAvant; }
    public String getPhotoApres() { return photoApres; }
    public void setPhotoApres(String photoApres) { this.photoApres = photoApres; }
    public Site getSite() { return site; }
    public void setSite(Site site) { this.site = site; }
    public Agent getAgent() { return agent; }
    public void setAgent(Agent agent) { this.agent = agent; }
}
