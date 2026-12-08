package com.driveeasy.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.driveeasy.entity.Vehicle;

public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    List<Vehicle> findByActiveTrue();
    List<Vehicle> findByCategoryIgnoreCaseAndActiveTrue(String category);
}
