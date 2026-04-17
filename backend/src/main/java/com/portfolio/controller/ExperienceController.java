package com.portfolio.controller;

import com.portfolio.entity.Experience;
import com.portfolio.service.impl.ExperienceService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/experiences")
@RequiredArgsConstructor
public class ExperienceController {
    private final ExperienceService service;

    @GetMapping
    public List<Experience> findAll() { return service.findAll(); }

    @PostMapping
    public Experience create(@RequestBody Experience payload) { return service.save(payload); }

    @PutMapping("/{id}")
    public Experience update(@PathVariable Long id, @RequestBody Experience payload) { return service.update(id, payload); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
