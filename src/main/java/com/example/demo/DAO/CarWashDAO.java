
package com.example.demo.DAO;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Component;

import com.example.demo.Model.CarWashEntity;
import com.example.demo.Repository.CarWashRepository;

@Component
public class CarWashDAO {

    private final CarWashRepository repository;

    public CarWashDAO(CarWashRepository repository) {
        this.repository = repository;
    }

    public CarWashEntity save(CarWashEntity service) {
        return repository.save(service);
    }

    public List<CarWashEntity> findAll() {
        return repository.findAll();
    }

    public Optional<CarWashEntity> findById(Long id) {
        return repository.findById(id);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
