package com.nettoyage.backend.controller;

import com.nettoyage.backend.entity.Produit;
import com.nettoyage.backend.repository.ProduitRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/produits")
@CrossOrigin(origins = "http://localhost:3000")
public class ProduitController {

    private final ProduitRepository repository;

    public ProduitController(ProduitRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Produit> getAll() { return repository.findAll(); }

    @PostMapping
    public Produit create(@RequestBody Produit produit) { return repository.save(produit); }

    @GetMapping("/{id}")
    public Produit getById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    @PutMapping("/{id}")
    public Produit update(@PathVariable Long id, @RequestBody Produit details) {
        Produit p = repository.findById(id).orElse(null);
        if (p != null) {
            p.setNom(details.getNom());
            p.setStock(details.getStock());
            p.setPrix(details.getPrix());
            p.setStockMin(details.getStockMin());
            return repository.save(p);
        }
        return null;
    }

    @PutMapping("/{id}/stock")
    public Produit updateStock(@PathVariable Long id, @RequestParam int quantite) {
        Produit p = repository.findById(id).orElse(null);
        if (p != null) {
            p.setStock(p.getStock() + quantite);
            return repository.save(p);
        }
        return null;
    }

    @GetMapping("/alertes")
    public List<Produit> getAlertes() {
        return repository.findAll().stream()
            .filter(p -> p.getStock() <= p.getStockMin())
            .toList();
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repository.deleteById(id); }
}
