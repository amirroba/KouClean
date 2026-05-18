package com.nettoyage.backend.repository;

import com.nettoyage.backend.entity.Contrat;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContratRepository extends JpaRepository<Contrat, Long> {
}