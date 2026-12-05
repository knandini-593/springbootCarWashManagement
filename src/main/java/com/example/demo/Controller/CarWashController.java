
package com.example.demo.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.demo.Model.CarWashEntity;
import com.example.demo.Service.CarWashService;

@RestController
@RequestMapping("/api/car-wash-services")
@CrossOrigin("*")
public class CarWashController {

    private final CarWashService service;

    public CarWashController(CarWashService service) {
        this.service = service;
    }

    @PostMapping
    public CarWashEntity addService(@RequestBody CarWashEntity data) {
        return service.addService(data);
    }

    @GetMapping
    public List<CarWashEntity> getAllServices() {
        return service.getAllServices();
    }

    @GetMapping("/{id}")
    public CarWashEntity getServiceById(@PathVariable Long id) {
        return service.getServiceById(id);
    }

    @PutMapping("/{id}")
    public CarWashEntity updateService(@PathVariable Long id,
                                       @RequestBody CarWashEntity data) {
        return service.updateService(id, data);
    }

    @DeleteMapping("/{id}")
    public String deleteService(@PathVariable Long id) {
        return service.deleteService(id);
    }
}
