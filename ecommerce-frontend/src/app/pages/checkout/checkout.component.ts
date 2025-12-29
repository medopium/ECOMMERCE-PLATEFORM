import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { AuthService } from '../../core/services/auth.service';
import { OrderRequest } from '../../models';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent {
  customerName = '';
  customerEmail = '';
  customerPhone = '';
  customerAddress = '';

  submitting = signal(false);
  error = signal('');
  orderPlaced = signal(false);
  orderId = signal<number | null>(null);

  constructor(
    public cartService: CartService,
    public authService: AuthService,
    private orderService: OrderService,
    private router: Router
  ) {
    // Pre-fill email if logged in
    if (this.authService.isLoggedIn()) {
      this.customerEmail = this.authService.user()?.email || '';
      this.customerName = this.authService.user()?.username || '';
    }
  }

  isFormValid(): boolean {
    return !!(this.customerName && this.customerEmail && this.customerPhone && this.customerAddress);
  }

  placeOrder(): void {
    if (!this.isFormValid()) return;

    this.submitting.set(true);
    this.error.set('');

    const cart = this.cartService.cart();
    if (!cart) return;

    const orderRequest: OrderRequest = {
      customerName: this.customerName,
      customerEmail: this.customerEmail,
      customerPhone: this.customerPhone,
      customerAddress: this.customerAddress,
      items: cart.items.map(item => ({
        productId: item.productId,
        quantity: item.quantity
      })),
      sessionId: this.cartService.getSessionId()
    };

    this.orderService.createOrder(orderRequest).subscribe({
      next: (order) => {
        this.submitting.set(false);
        this.orderPlaced.set(true);
        this.orderId.set(order.id);
      },
      error: (err) => {
        this.submitting.set(false);
        this.error.set(err.error?.message || 'Failed to place order. Please try again.');
      }
    });
  }
}
