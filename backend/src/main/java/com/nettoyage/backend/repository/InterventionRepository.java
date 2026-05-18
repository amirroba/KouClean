package com.nettoyage.backend.repository;

import com.nettoyage.backend.entity.Intervention;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface InterventionRepository extends JpaRepository<Intervention, Long> {
    List<Intervention> findByDate(LocalDate date);
    List<Intervention> findByDateBetween(LocalDate debut, LocalDate fin);
    List<Intervention> findByAgentId(Long agentId);
}
