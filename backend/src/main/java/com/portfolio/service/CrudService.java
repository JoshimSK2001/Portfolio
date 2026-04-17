package com.portfolio.service;

import java.util.List;

public interface CrudService<T> {
    List<T> findAll();
    T save(T item);
    T update(Long id, T item);
    void delete(Long id);
}
