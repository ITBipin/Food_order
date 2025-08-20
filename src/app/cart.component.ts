import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CartService, CartItem } from './cart.service';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit, OnDestroy {
  cart: CartItem[] = [];
  private routerSub: Subscription | undefined;

  constructor(private cartService: CartService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.updateCart();
    this.routerSub = this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd && this.router.url.includes('/dashboard/cart')) {
        this.updateCart();
        this.cdr.detectChanges();
      }
    });
  }

  ngOnDestroy() {
    this.routerSub?.unsubscribe();
  }

  updateCart() {
    this.cart = this.cartService.getCart();
    this.cdr.detectChanges();
  }

  get total() {
    return this.cart.reduce((sum, item) => sum + item.price, 0);
  }

  removeItem(index: number) {
    this.cartService.removeItem(index);
    this.updateCart();
  }
}
