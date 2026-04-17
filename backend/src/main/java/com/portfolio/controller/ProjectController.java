package com.portfolio.controller;

import com.portfolio.entity.Project;
import com.portfolio.service.impl.ProjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {
    private final ProjectService service;

    @GetMapping
    public List<Project> findAll() { return service.findAll(); }

    @PostMapping
    public Project create(@RequestBody Project payload) { return service.save(payload); }

    @PutMapping("/{id}")
    public Project update(@PathVariable Long id, @RequestBody Project payload) { return service.update(id, payload); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
