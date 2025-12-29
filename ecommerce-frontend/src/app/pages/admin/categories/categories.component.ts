import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { Category } from '../../../models';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent implements OnInit {
  categories = signal<Category[]>([]);
  showForm = false;
  editing: Category | null = null;
  formData = { name: '', description: '', imageUrl: '' };

  constructor(private productService: ProductService) { }

  ngOnInit(): void { this.load(); }
  load(): void { this.productService.getCategories().subscribe(c => this.categories.set(c)); }
  resetForm(): void { this.formData = { name: '', description: '', imageUrl: '' }; }

  edit(cat: Category): void {
    this.editing = cat;
    this.formData = { name: cat.name, description: cat.description || '', imageUrl: cat.imageUrl || '' };
    this.showForm = true;
  }

  save(): void {
    if (this.editing) {
      this.productService.updateCategory(this.editing.id, this.formData).subscribe(() => { this.load(); this.showForm = false; });
    } else {
      this.productService.createCategory(this.formData).subscribe(() => { this.load(); this.showForm = false; });
    }
  }

  delete(id: number): void { if (confirm('Delete?')) this.productService.deleteCategory(id).subscribe(() => this.load()); }
}
