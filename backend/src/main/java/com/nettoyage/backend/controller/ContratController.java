package com.nettoyage.backend.controller;

import com.nettoyage.backend.entity.Contrat;
import com.nettoyage.backend.repository.ContratRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/contrats")
@CrossOrigin(origins = "http://localhost:3000")
public class ContratController {

    private final ContratRepository repository;

    public ContratController(ContratRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Contrat> getAll() { return repository.findAll(); }

    @PostMapping
    public Contrat create(@RequestBody Contrat contrat) { return repository.save(contrat); }

    @GetMapping("/{id}")
    public Contrat getById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    @PutMapping("/{id}")
    public Contrat update(@PathVariable Long id, @RequestBody Contrat details) {
        Contrat c = repository.findById(id).orElse(null);
        if (c != null) {
            c.setDateDebut(details.getDateDebut());
            c.setDateFin(details.getDateFin());
            c.setType(details.getType());
            c.setMontant(details.getMontant());
            c.setClient(details.getClient());
            return repository.save(c);
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repository.deleteById(id); }
}
