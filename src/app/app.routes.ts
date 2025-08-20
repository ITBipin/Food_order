
import { Routes } from '@angular/router';
import { LoginComponent } from './login.component';
import { DashboardComponent } from './dashboard.component';
import { FoodListComponent } from './food-list.component';
import { CartComponent } from './cart.component';
import { PaymentComponent } from './payment.component';
import { OrdersComponent } from './orders.component';
import { ProfileComponent } from './profile.component';

export const routes: Routes = [
	{ path: '', component: LoginComponent },
	{
		path: 'dashboard',
		component: DashboardComponent,
		children: [
			{ path: '', redirectTo: 'item-list', pathMatch: 'full' },
			{ path: 'item-list', component: FoodListComponent },
			{ path: 'cart', component: CartComponent },
			{ path: 'payment', component: PaymentComponent },
			{ path: 'orders', component: OrdersComponent },
			{ path: 'profile', component: ProfileComponent },
		]
	},
];
