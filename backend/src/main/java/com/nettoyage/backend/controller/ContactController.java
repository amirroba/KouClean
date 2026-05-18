package com.nettoyage.backend.controller;

import com.nettoyage.backend.entity.ContactMessage;
import com.nettoyage.backend.repository.ContactMessageRepository;
import com.nettoyage.backend.service.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "*")
public class ContactController {

    private final ContactMessageRepository contactMessageRepository;
    private final NotificationService notificationService;

    private static final String CONTACT_EMAIL = "contact@kouclean.fr";

    public ContactController(ContactMessageRepository contactMessageRepository,
                             NotificationService notificationService) {
        this.contactMessageRepository = contactMessageRepository;
        this.notificationService = notificationService;
    }

    @PostMapping
    public ResponseEntity<String> envoyerMessage(@RequestBody ContactMessage msg) {
        contactMessageRepository.save(msg);

        String sujet = "KOUCLEAN — Nouveau message de " + msg.getNom();
        String corps = "Vous avez reçu un nouveau message via le formulaire de contact.\n\n"
                + "Nom    : " + msg.getNom() + "\n"
                + "Email  : " + msg.getEmail() + "\n\n"
                + "Message :\n" + msg.getMessage();

        notificationService.envoyerEmail(CONTACT_EMAIL, sujet, corps);

        return ResponseEntity.ok("Message envoyé avec succès");
    }
}
