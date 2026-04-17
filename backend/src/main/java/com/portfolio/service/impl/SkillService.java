package com.portfolio.service.impl;

import com.portfolio.entity.Skill;
import com.portfolio.repository.SkillRepository;
import com.portfolio.service.CrudService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SkillService implements CrudService<Skill> {
    private final SkillRepository repository;

    @Override
    public List<Skill> findAll() { return repository.findAll(); }

    @Override
    public Skill save(Skill item) { return repository.save(item); }

    @Override
    public Skill update(Long id, Skill item) {
        item.setId(id);
        return repository.save(item);
    }

    @Override
    public void delete(Long id) { repository.deleteById(id); }
}
