package com.nettoyage.backend.controller;

import com.nettoyage.backend.entity.Intervention;
import com.nettoyage.backend.repository.InterventionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/interventions")
@CrossOrigin(origins = "http://localhost:3000")
public class InterventionController {

    @Autowired
    private InterventionRepository interventionRepository;

    @GetMapping
    public List<Intervention> getAllInterventions() {
        return interventionRepository.findAll();
    }

    @PostMapping
    public Intervention createIntervention(@RequestBody Intervention intervention) {
        return interventionRepository.save(intervention);
    }

    @GetMapping("/{id}")
    public Intervention getInterventionById(@PathVariable Long id) {
        return interventionRepository.findById(id).orElse(null);
    }

    @PutMapping("/{id}")
    public Intervention updateIntervention(@PathVariable Long id, @RequestBody Intervention interventionDetails) {
        Intervention intervention = interventionRepository.findById(id).orElse(null);
        if (intervention != null) {
            intervention.setDate(interventionDetails.getDate());
            intervention.setHeure(interventionDetails.getHeure());
            intervention.setStatut(interventionDetails.getStatut());
            intervention.setSite(interventionDetails.getSite());
            intervention.setAgent(interventionDetails.getAgent());
            return interventionRepository.save(intervention);
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public void deleteIntervention(@PathVariable Long id) {
        interventionRepository.deleteById(id);
    }
}