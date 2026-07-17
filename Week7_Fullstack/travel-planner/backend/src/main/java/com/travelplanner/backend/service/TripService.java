package com.travelplanner.backend.service;

import com.travelplanner.backend.exception.ResourceNotFoundException;
import com.travelplanner.backend.model.Trip;
import com.travelplanner.backend.repository.TripRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TripService {

    private final TripRepository tripRepository;

    @Autowired
    public TripService(TripRepository tripRepository) {
        this.tripRepository = tripRepository;
    }

    public List<Trip> getAllTrips() {
        return tripRepository.findAll();
    }

    public Trip getTripById(Long id) {
        return tripRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Trip not found with id: " + id));
    }

    public List<Trip> searchByDestination(String destination) {
        return tripRepository.findByDestinationContainingIgnoreCase(destination);
    }

    public Trip createTrip(Trip trip) {
        return tripRepository.save(trip);
    }

    public Trip updateTrip(Long id, Trip updatedTrip) {
        Trip existing = getTripById(id);
        existing.setDestination(updatedTrip.getDestination());
        existing.setDescription(updatedTrip.getDescription());
        existing.setStartDate(updatedTrip.getStartDate());
        existing.setEndDate(updatedTrip.getEndDate());
        existing.setBudget(updatedTrip.getBudget());
        existing.setImageUrl(updatedTrip.getImageUrl());
        return tripRepository.save(existing);
    }

    public void deleteTrip(Long id) {
        Trip existing = getTripById(id);
        tripRepository.delete(existing);
    }
}
