package com.portfolio.service.impl;

import com.portfolio.entity.Experience;
import com.portfolio.repository.ExperienceRepository;
import com.portfolio.service.CrudService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ExperienceService implements CrudService<Experience> {
    private final ExperienceRepository repository;

    @Override
    public List<Experience> findAll() { return repository.findAll(); }

    @Override
    public Experience save(Experience item) { return repository.save(item); }

    @Override
    public Experience update(Long id, Experience item) {
        item.setId(id);
        return repository.save(item);
    }

    @Override
    public void delete(Long id) { repository.deleteById(id); }
}
