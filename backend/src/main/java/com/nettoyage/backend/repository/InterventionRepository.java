package com.nettoyage.backend.repository;

import com.nettoyage.backend.entity.Intervention;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InterventionRepository extends JpaRepository<Intervention, Long> {
}