import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product, Category } from '../../models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  selectedCategory = signal<Category | null>(null);
  loading = signal(true);
  addingToCart = signal<number | null>(null);

  filteredProducts = () => {
    const category = this.selectedCategory();
    if (!category) return this.products();
    return this.products().filter(p => p.categoryId === category.id);
  };

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.productService.getProducts().subscribe(products => {
      this.products.set(products);
      this.loading.set(false);
    });

    this.productService.getCategories().subscribe(categories => {
      this.categories.set(categories);
    });
  }

  selectCategory(category: Category | null): void {
    this.selectedCategory.set(category);
  }

  getCategoryIcon(name: string): string {
    const icons: Record<string, string> = {
      'Electronics': '📱',
      'Clothing': '👔',
      'Home & Garden': '🏠',
      'Sports': '⚽',
      'Books': '📚'
    };
    return icons[name] || '📦';
  }

  addToCart(product: Product): void {
    this.addingToCart.set(product.id);
    this.cartService.addToCart(product.id, 1).subscribe({
      next: () => {
        this.addingToCart.set(null);
      },
      error: () => {
        this.addingToCart.set(null);
      }
    });
  }

  scrollToProducts(): void {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  }
}
