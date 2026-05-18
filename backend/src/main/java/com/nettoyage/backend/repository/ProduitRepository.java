package com.nettoyage.backend.repository;

import com.nettoyage.backend.entity.Produit;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProduitRepository extends JpaRepository<Produit, Long> {
}