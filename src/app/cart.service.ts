import { Injectable } from '@angular/core';

export interface CartItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private items: CartItem[] = [];

  getCart() {
    return this.items;
  }

  addToCart(item: CartItem) {
    this.items.push({ ...item });
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }

  clearCart() {
    this.items = [];
  }
}
