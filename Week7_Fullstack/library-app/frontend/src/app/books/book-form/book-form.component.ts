import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../book.service';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './book-form.component.html'
})
export class BookFormComponent implements OnInit {

  isEditMode = false;
  bookId: number | null = null;

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private route: ActivatedRoute,
    private router: Router
  ) {

    this.form = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      genre: [''],
      publicationYear: [new Date().getFullYear(), Validators.required]
    });

  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.isEditMode = true;
      this.bookId = Number(idParam);
    }
  }

  submit(): void {

    if (this.form.invalid) return;

    const value = this.form.getRawValue() as any;

    const request = this.isEditMode && this.bookId
      ? this.bookService.update(this.bookId, value)
      : this.bookService.create(value);

    request.subscribe(() => this.router.navigate(['/books']));
  }
}