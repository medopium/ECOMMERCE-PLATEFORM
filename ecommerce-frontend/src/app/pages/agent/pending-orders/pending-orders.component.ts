import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../models';

@Component({
  selector: 'app-pending-orders',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pending-orders.component.html',
  styleUrl: './pending-orders.component.css'
})
export class PendingOrdersComponent implements OnInit {
  orders = signal<Order[]>([]);
  loading = signal(true);

  constructor(private orderService: OrderService) { }

  ngOnInit(): void { this.loadOrders(); }

  loadOrders(): void {
    this.orderService.getPendingOrders().subscribe({
      next: (orders) => { this.orders.set(orders); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  confirmOrder(id: number): void {
    this.orderService.confirmOrder(id).subscribe(() => this.loadOrders());
  }

  cancelOrder(id: number): void {
    this.orderService.cancelOrder(id).subscribe(() => this.loadOrders());
  }
}
