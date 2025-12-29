import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { Product, Category } from '../../../models';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  showForm = false;
  editingProduct: Product | null = null;
  formData = { name: '', description: '', price: 0, imageUrl: '', categoryId: 0, stock: 0, active: true };

  constructor(private productService: ProductService) { }

  ngOnInit(): void { this.loadProducts(); this.loadCategories(); }

  loadProducts(): void { this.productService.getAllProducts().subscribe(p => this.products.set(p)); }
  loadCategories(): void { this.productService.getCategories().subscribe(c => this.categories.set(c)); }

  resetForm(): void { this.formData = { name: '', description: '', price: 0, imageUrl: '', categoryId: 0, stock: 0, active: true }; }

  editProduct(product: Product): void {
    this.editingProduct = product;
    this.formData = { name: product.name, description: product.description, price: product.price, imageUrl: product.imageUrl, categoryId: product.categoryId, stock: product.stock || 0, active: product.active };
    this.showForm = true;
  }

  saveProduct(): void {
    const data = { ...this.formData };
    if (this.editingProduct) {
      this.productService.updateProduct(this.editingProduct.id, data).subscribe(() => { this.loadProducts(); this.showForm = false; });
    } else {
      this.productService.createProduct(data).subscribe(() => { this.loadProducts(); this.showForm = false; });
    }
  }

  deleteProduct(id: number): void { if (confirm('Delete this product?')) this.productService.deleteProduct(id).subscribe(() => this.loadProducts()); }
}
