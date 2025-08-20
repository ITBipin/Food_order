import { Component } from '@angular/core';
import { CartService } from './cart.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-food-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './food-list.component.html',
  styleUrls: ['./food-list.component.scss']
})
export class FoodListComponent {
  foodItems: FoodItem[] = [
    {
      id: 1,
      name: 'Pizza',
      description: 'Cheesy pizza with toppings',
      price: 299,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 2,
      name: 'Cake',
      description: 'Delicious chocolate cake',
      price: 399,
      image: 'https://images.unsplash.com/photo-1505250469679-203ad9ced0cb?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 3,
      name: 'Pastry',
      description: 'Fresh cream pastry',
      price: 99,
      image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80'
    }
  ];
  
  filteredItems: FoodItem[] = [...this.foodItems];
  showToast = false;
  toastMsg = '';

  constructor(private cartService: CartService, private route: ActivatedRoute, private router: Router) {
    this.route.queryParams.subscribe(params => {
      const search = (params['search'] || '').trim().toLowerCase();
      if (search) {
        this.filteredItems = this.foodItems.filter(item => item.name.toLowerCase().includes(search));
      } else {
        this.filteredItems = [...this.foodItems];
      }
    });
  }

  addToCart(item: FoodItem) {
    this.cartService.addToCart(item);
    this.toastMsg = `${item.name} added to cart!`;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 1500);
  }
}
