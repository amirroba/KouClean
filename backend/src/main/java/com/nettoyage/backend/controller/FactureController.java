package com.nettoyage.backend.controller;

import com.nettoyage.backend.entity.Facture;
import com.nettoyage.backend.repository.FactureRepository;
import com.nettoyage.backend.service.PdfService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/factures")
@CrossOrigin(origins = "http://localhost:3000")
public class FactureController {

    private final FactureRepository repository;
    private final PdfService pdfService;

    public FactureController(FactureRepository repository, PdfService pdfService) {
        this.repository = repository;
        this.pdfService = pdfService;
    }

    @GetMapping
    public List<Facture> getAll() { return repository.findAll(); }

    @PostMapping
    public Facture create(@RequestBody Facture facture) { return repository.save(facture); }

    @GetMapping("/{id}")
    public Facture getById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    @PutMapping("/{id}")
    public Facture update(@PathVariable Long id, @RequestBody Facture details) {
        Facture f = repository.findById(id).orElse(null);
        if (f != null) {
            f.setMontant(details.getMontant());
            f.setDate(details.getDate());
            f.setStatut(details.getStatut());
            f.setDescription(details.getDescription());
            f.setClient(details.getClient());
            return repository.save(f);
        }
        return null;
    }

    @PutMapping("/{id}/statut")
    public Facture updateStatut(@PathVariable Long id, @RequestParam String statut) {
        Facture f = repository.findById(id).orElse(null);
        if (f != null) { f.setStatut(statut); return repository.save(f); }
        return null;
    }

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> downloadPdf(@PathVariable Long id) {
        Facture f = repository.findById(id).orElse(null);
        if (f == null) return ResponseEntity.notFound().build();
        try {
            byte[] pdf = pdfService.generateFacturePdf(f);
            return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=facture-" + id + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repository.deleteById(id); }
}
