import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="orders-container"><h2>Orders</h2><p>Your order history will appear here.</p></div>`,
  // styleUrls: ['./orders.component.scss']
})
export class OrdersComponent {}
