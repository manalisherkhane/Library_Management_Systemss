import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {

  productService = inject(ProductService);
  cartService = inject(CartService);

  searchText = '';
  selectedCategory = 'all';
  sortOption = 'default';

  ngOnInit(): void {
    this.productService.fetchProducts().subscribe();
  }

  get categories(): string[] {

    const categories = this.productService.products().map(
      product => product.category
    );

    return [...new Set(categories)];

  }

  get filteredProducts(): Product[] {

  let products = this.productService.products().filter(product => {

    const matchesSearch =
      product.title
      .toLowerCase()
      .includes(this.searchText.toLowerCase());

    const matchesCategory =
      this.selectedCategory === 'all'
      || product.category === this.selectedCategory;

    return matchesSearch && matchesCategory;

  });

  switch (this.sortOption) {

    case 'priceLow':
      return [...products].sort((a, b) => a.price - b.price);

    case 'priceHigh':
      return [...products].sort((a, b) => b.price - a.price);

    case 'rating':
      return [...products].sort((a, b) => b.rating.rate - a.rating.rate);

    default:
      return products;

  }

}

}