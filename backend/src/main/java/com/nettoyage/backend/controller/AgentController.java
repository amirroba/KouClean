package com.nettoyage.backend.controller;

import com.nettoyage.backend.entity.Agent;
import com.nettoyage.backend.repository.AgentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/agents")
@CrossOrigin(origins = "http://localhost:3000")
public class AgentController {

    @Autowired
    private AgentRepository agentRepository;

    @GetMapping
    public List<Agent> getAllAgents() {
        return agentRepository.findAll();
    }

    @PostMapping
    public Agent createAgent(@RequestBody Agent agent) {
        return agentRepository.save(agent);
    }

    @GetMapping("/{id}")
    public Agent getAgentById(@PathVariable Long id) {
        return agentRepository.findById(id).orElse(null);
    }

    @PutMapping("/{id}")
    public Agent updateAgent(@PathVariable Long id, @RequestBody Agent agentDetails) {
        Agent agent = agentRepository.findById(id).orElse(null);
        if (agent != null) {
            agent.setNom(agentDetails.getNom());
            agent.setPrenom(agentDetails.getPrenom());
            agent.setEmail(agentDetails.getEmail());
            agent.setTelephone(agentDetails.getTelephone());
            return agentRepository.save(agent);
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public void deleteAgent(@PathVariable Long id) {
        agentRepository.deleteById(id);
    }
}