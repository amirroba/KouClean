package com.nettoyage.backend.service;

import com.nettoyage.backend.entity.Intervention;
import com.nettoyage.backend.entity.Produit;
import com.nettoyage.backend.repository.InterventionRepository;
import com.nettoyage.backend.repository.ProduitRepository;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class NotificationService {

    private final JavaMailSender mailSender;
    private final InterventionRepository interventionRepository;
    private final ProduitRepository produitRepository;

    private static final String ADMIN_EMAIL = "admin@kouclean.com";

    public NotificationService(JavaMailSender mailSender,
                                InterventionRepository interventionRepository,
                                ProduitRepository produitRepository) {
        this.mailSender = mailSender;
        this.interventionRepository = interventionRepository;
        this.produitRepository = produitRepository;
    }

    // Rappel interventions J-1 — chaque jour à 8h
    @Scheduled(cron = "0 0 8 * * ?")
    public void rappelInterventionsDemain() {
        LocalDate demain = LocalDate.now().plusDays(1);
        List<Intervention> interventions = interventionRepository.findByDate(demain);
        if (interventions.isEmpty()) return;

        StringBuilder corps = new StringBuilder();
        corps.append("RAPPEL — Interventions prévues demain (").append(demain).append(") :\n\n");
        for (Intervention i : interventions) {
            corps.append("• ").append(i.getHeure()).append(" — ")
                 .append(i.getSite() != null ? i.getSite().getNom() : "Site inconnu")
                 .append(" — Agent : ")
                 .append(i.getAgent() != null ? i.getAgent().getNom() + " " + i.getAgent().getPrenom() : "Non assigné")
                 .append("\n");
        }
        envoyerEmail(ADMIN_EMAIL, "KOUCLEAN — Rappel interventions du " + demain, corps.toString());
    }

    // Alertes stock bas — chaque jour à 9h
    @Scheduled(cron = "0 0 9 * * ?")
    public void alertesStock() {
        List<Produit> alertes = produitRepository.findAll().stream()
            .filter(p -> p.getStock() <= p.getStockMin())
            .toList();
        if (alertes.isEmpty()) return;

        StringBuilder corps = new StringBuilder();
        corps.append("ALERTE STOCK — Produits sous le seuil minimum :\n\n");
        for (Produit p : alertes) {
            corps.append("• ").append(p.getNom())
                 .append(" — Stock actuel : ").append(p.getStock())
                 .append(" / Seuil min : ").append(p.getStockMin())
                 .append("\n");
        }
        envoyerEmail(ADMIN_EMAIL, "KOUCLEAN — Alerte stock produits", corps.toString());
    }

    public void envoyerEmail(String destinataire, String sujet, String corps) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("contact@kouclean.fr");
            message.setTo(destinataire);
            message.setSubject(sujet);
            message.setText(corps);
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Erreur envoi email : " + e.getMessage());
        }
    }
}
