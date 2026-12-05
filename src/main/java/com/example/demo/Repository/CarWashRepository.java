
package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.Model.CarWashEntity;

public interface CarWashRepository
        extends JpaRepository<CarWashEntity, Long> {

}
