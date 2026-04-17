package com.portfolio.controller;

import com.portfolio.entity.Education;
import com.portfolio.service.impl.EducationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/educations")
@RequiredArgsConstructor
public class EducationController {
    private final EducationService service;

    @GetMapping
    public List<Education> findAll() { return service.findAll(); }

    @PostMapping
    public Education create(@RequestBody Education payload) { return service.save(payload); }

    @PutMapping("/{id}")
    public Education update(@PathVariable Long id, @RequestBody Education payload) { return service.update(id, payload); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
