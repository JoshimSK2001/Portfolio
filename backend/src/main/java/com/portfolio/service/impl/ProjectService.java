package com.portfolio.service.impl;

import com.portfolio.entity.Project;
import com.portfolio.repository.ProjectRepository;
import com.portfolio.service.CrudService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProjectService implements CrudService<Project> {
    private final ProjectRepository repository;

    @Override
    public List<Project> findAll() { return repository.findAll(); }

    @Override
    public Project save(Project item) { return repository.save(item); }

    @Override
    public Project update(Long id, Project item) {
        item.setId(id);
        return repository.save(item);
    }

    @Override
    public void delete(Long id) { repository.deleteById(id); }
}
