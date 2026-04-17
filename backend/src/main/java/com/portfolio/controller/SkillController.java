package com.portfolio.controller;

import com.portfolio.entity.Skill;
import com.portfolio.service.impl.SkillService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
@RequiredArgsConstructor
public class SkillController {
    private final SkillService service;

    @GetMapping
    public List<Skill> findAll() { return service.findAll(); }

    @PostMapping
    public Skill create(@RequestBody Skill payload) { return service.save(payload); }

    @PutMapping("/{id}")
    public Skill update(@PathVariable Long id, @RequestBody Skill payload) { return service.update(id, payload); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
