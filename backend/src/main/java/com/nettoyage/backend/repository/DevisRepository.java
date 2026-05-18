package com.nettoyage.backend.repository;

import com.nettoyage.backend.entity.Devis;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DevisRepository extends JpaRepository<Devis, Long> {
}