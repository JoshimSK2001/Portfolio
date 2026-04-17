package com.portfolio.service.impl;

import com.portfolio.entity.Education;
import com.portfolio.repository.EducationRepository;
import com.portfolio.service.CrudService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EducationService implements CrudService<Education> {
    private final EducationRepository repository;

    @Override
    public List<Education> findAll() { return repository.findAll(); }

    @Override
    public Education save(Education item) { return repository.save(item); }

    @Override
    public Education update(Long id, Education item) {
        item.setId(id);
        return repository.save(item);
    }

    @Override
    public void delete(Long id) { repository.deleteById(id); }
}
