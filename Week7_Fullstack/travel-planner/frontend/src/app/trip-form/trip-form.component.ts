import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripService } from '../services/trip.service';

@Component({
  selector: 'app-trip-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './trip-form.component.html',
  styleUrls: ['./trip-form.component.css']
})
export class TripFormComponent implements OnInit {
  form: FormGroup;
  isEditMode = false;
  tripId: number | null = null;
  submitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private tripService: TripService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      destination: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', [Validators.maxLength(1000)]],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      budget: [0, [Validators.required, Validators.min(0)]],
      imageUrl: ['']
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.tripId = Number(idParam);
      this.tripService.getTripById(this.tripId).subscribe({
        next: (trip) => this.form.patchValue(trip),
        error: (err) => {
          this.errorMessage = 'Could not load trip for editing.';
          console.error(err);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    const tripData = this.form.value;

    const request = this.isEditMode && this.tripId
      ? this.tripService.updateTrip(this.tripId, tripData)
      : this.tripService.createTrip(tripData);

    request.subscribe({
      next: () => this.router.navigate(['/trips']),
      error: (err) => {
        this.errorMessage = 'Save failed. Please check the form and try again.';
        this.submitting = false;
        console.error(err);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/trips']);
  }
}
