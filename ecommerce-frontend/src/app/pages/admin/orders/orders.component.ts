import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../models';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent implements OnInit {
  orders = signal<Order[]>([]);

  constructor(private orderService: OrderService) { }

  ngOnInit(): void { this.load(); }
  load(): void { this.orderService.getAllOrders().subscribe(o => this.orders.set(o)); }
  confirm(id: number): void { this.orderService.confirmOrder(id).subscribe(() => this.load()); }
  cancel(id: number): void { this.orderService.cancelOrder(id).subscribe(() => this.load()); }
}
