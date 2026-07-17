package com.travelplanner.backend.repository;

import com.travelplanner.backend.model.Trip;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TripRepository extends JpaRepository<Trip, Long> {

    // Spring Data JPA auto-implements this from the method name
    List<Trip> findByDestinationContainingIgnoreCase(String destination);
}
