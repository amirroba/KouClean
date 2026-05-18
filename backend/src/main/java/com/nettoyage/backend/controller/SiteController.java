package com.nettoyage.backend.controller;

import com.nettoyage.backend.entity.Site;
import com.nettoyage.backend.repository.SiteRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/sites")
@CrossOrigin(origins = "http://localhost:3000")
public class SiteController {

    private final SiteRepository repository;

    public SiteController(SiteRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Site> getAll() { return repository.findAll(); }

    @PostMapping
    public Site create(@RequestBody Site site) { return repository.save(site); }

    @GetMapping("/{id}")
    public Site getById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    @PutMapping("/{id}")
    public Site update(@PathVariable Long id, @RequestBody Site details) {
        Site s = repository.findById(id).orElse(null);
        if (s != null) {
            s.setNom(details.getNom());
            s.setAdresse(details.getAdresse());
            s.setClient(details.getClient());
            return repository.save(s);
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repository.deleteById(id); }
}
