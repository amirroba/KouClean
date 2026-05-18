package com.nettoyage.backend.controller;

import com.nettoyage.backend.entity.Intervention;
import com.nettoyage.backend.repository.InterventionRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/photos")
@CrossOrigin(origins = "http://localhost:3000")
public class PhotoController {

    private final InterventionRepository interventionRepository;
    private static final String UPLOAD_DIR = "uploads/";

    public PhotoController(InterventionRepository interventionRepository) {
        this.interventionRepository = interventionRepository;
        new File(UPLOAD_DIR).mkdirs();
    }

    @PostMapping("/{interventionId}/avant")
    public ResponseEntity<Map<String, String>> uploadAvant(
            @PathVariable Long interventionId,
            @RequestParam("file") MultipartFile file) {
        return uploadPhoto(interventionId, file, "avant");
    }

    @PostMapping("/{interventionId}/apres")
    public ResponseEntity<Map<String, String>> uploadApres(
            @PathVariable Long interventionId,
            @RequestParam("file") MultipartFile file) {
        return uploadPhoto(interventionId, file, "apres");
    }

    private ResponseEntity<Map<String, String>> uploadPhoto(
            Long interventionId, MultipartFile file, String type) {
        try {
            Intervention intervention = interventionRepository.findById(interventionId).orElse(null);
            if (intervention == null) return ResponseEntity.notFound().build();

            String ext = getExtension(file.getOriginalFilename());
            String filename = UUID.randomUUID() + ext;
            Path path = Paths.get(UPLOAD_DIR + filename);
            Files.write(path, file.getBytes());

            String url = "http://localhost:8080/uploads/" + filename;
            if ("avant".equals(type)) intervention.setPhotoAvant(url);
            else intervention.setPhotoApres(url);
            interventionRepository.save(intervention);

            return ResponseEntity.ok(Map.of("url", url));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    private String getExtension(String filename) {
        if (filename == null) return ".jpg";
        int dot = filename.lastIndexOf('.');
        return dot >= 0 ? filename.substring(dot) : ".jpg";
    }
}
