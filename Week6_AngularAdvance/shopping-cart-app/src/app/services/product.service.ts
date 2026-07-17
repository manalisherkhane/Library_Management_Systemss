import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'https://fakestoreapi.com/products';


  products = signal<Product[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  fetchProducts(): Observable<Product[]> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.get<Product[]>(this.apiUrl).pipe(
      tap((data) => {
        this.products.set(data);
        this.loading.set(false);
      }),
      catchError((err) => {
        this.error.set('Failed to load products. Please try again.');
        this.loading.set(false);
        return of([]);
      })
    );
  }
}