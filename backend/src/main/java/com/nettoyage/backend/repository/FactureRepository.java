package com.nettoyage.backend.repository;

import com.nettoyage.backend.entity.Facture;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FactureRepository extends JpaRepository<Facture, Long> {
}