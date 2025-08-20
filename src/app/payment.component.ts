import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.scss']
})
export class PaymentComponent {
  cardNumber = '';
  expiry = '';
  cvv = '';
  name = '';

  pay() {
    // Simulate payment
    alert('Payment successful!');
  }
}
