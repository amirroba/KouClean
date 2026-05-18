package com.nettoyage.backend.repository;

import com.nettoyage.backend.entity.Site;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SiteRepository extends JpaRepository<Site, Long> {
}