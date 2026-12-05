
package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.CarWashDAO;
import com.example.demo.Model.CarWashEntity;

@Service
public class CarWashService {

    private final CarWashDAO dao;

    public CarWashService(CarWashDAO dao) {
        this.dao = dao;
    }

    public CarWashEntity addService(CarWashEntity service) {
        return dao.save(service);
    }

    public List<CarWashEntity> getAllServices() {
        return dao.findAll();
    }

    public CarWashEntity getServiceById(Long id) {
        return dao.findById(id)
                .orElseThrow(() -> new RuntimeException("Service not found"));
    }

    public CarWashEntity updateService(Long id, CarWashEntity service) {
        CarWashEntity existing = getServiceById(id);

        existing.setServiceName(service.getServiceName());
        existing.setServiceType(service.getServiceType());
        existing.setVehicleType(service.getVehicleType());
        existing.setServicePrice(service.getServicePrice());
        existing.setEstimatedDuration(service.getEstimatedDuration());
        existing.setServiceDescription(service.getServiceDescription());
        existing.setAvailabilityStatus(service.getAvailabilityStatus());

        return dao.save(existing);
    }

    public String deleteService(Long id) {
        getServiceById(id);
        dao.delete(id);
        return "Car wash service deleted successfully";
    }
}
