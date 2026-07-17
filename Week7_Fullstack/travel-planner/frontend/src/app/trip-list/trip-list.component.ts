import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Trip } from '../models/trip.model';
import { TripService } from '../services/trip.service';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './trip-list.component.html',
  styleUrls: ['./trip-list.component.css']
})
export class TripListComponent implements OnInit {

  trips: Trip[] = [];
  filteredTrips: Trip[] = [];

  loading = true;
  errorMessage = '';

  searchText = '';

  constructor(private tripService: TripService) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.loading = true;

    this.tripService.getAllTrips().subscribe({
      next: (data) => {
        this.trips = data;
        this.filteredTrips = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Could not load trips. Is the backend running?';
        this.loading = false;
        console.error(err);
      }
    });
  }

  searchTrips() {
    const value = this.searchText.toLowerCase();

    this.filteredTrips = this.trips.filter(trip =>
      trip.destination.toLowerCase().includes(value)
    );
  }

  get totalTrips(): number {
    return this.trips.length;
  }

  get totalBudget(): number {
    return this.trips.reduce((sum, trip) => sum + trip.budget, 0);
  }

  deleteTrip(id: number | undefined): void {

    if (!id) return;

    if (!confirm('Delete this trip?')) return;

    this.tripService.deleteTrip(id).subscribe({
      next: () => {

        this.trips = this.trips.filter(t => t.id !== id);
        this.searchTrips();

      },
      error: err => console.error(err)
    });

  }

}