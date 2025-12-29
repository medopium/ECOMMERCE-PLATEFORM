import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../models';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.css'
})
export class OrderDetailComponent implements OnInit {
  order = signal<Order | null>(null);
  loading = signal(true);

  constructor(private route: ActivatedRoute, private orderService: OrderService) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.orderService.getOrder(id).subscribe({
        next: (order) => { this.order.set(order); this.loading.set(false); },
        error: () => this.loading.set(false)
      });
    }
  }

  confirm(): void {
    const order = this.order();
    if (order) {
      this.orderService.confirmOrder(order.id).subscribe(updated => this.order.set(updated));
    }
  }

  cancel(): void {
    const order = this.order();
    if (order) {
      this.orderService.cancelOrder(order.id).subscribe(updated => this.order.set(updated));
    }
  }
}
