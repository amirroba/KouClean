package com.nettoyage.backend.controller;

import com.nettoyage.backend.entity.Devis;
import com.nettoyage.backend.repository.DevisRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/devis")
@CrossOrigin(origins = "http://localhost:3000")
public class DevisController {

    private final DevisRepository repository;

    public DevisController(DevisRepository repository) {
        this.repository = repository;
    }

    // 🔵 CREATE (form React)
    @PostMapping
    public Devis create(@RequestBody Devis devis) {
        System.out.println("RECU BACKEND => " + devis.getService());
        return repository.save(devis);
    }

    // 🟢 READ ALL (dashboard admin)
    @GetMapping
    public List<Devis> getAll() {
        return repository.findAll();
    }

    // 🟡 READ ONE
    @GetMapping("/{id}")
    public Devis getById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    // 🔴 DELETE
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repository.deleteById(id);
    }

   

    // 🟣 UPDATE STATUT (bonus utile dashboard)
    @PutMapping("/{id}/statut")
    public Devis updateStatut(@PathVariable Long id, @RequestParam String statut) {
        Devis d = repository.findById(id).orElse(null);
        if (d != null) {
            d.setStatut(statut);
            return repository.save(d);
        }
        return null;
    }
}