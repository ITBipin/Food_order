
import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  isLogin = true;
  email = '';
  password = '';
  name = '';

  showAlert = false;
  alertMessage = '';

  toggleMode() {
    this.isLogin = !this.isLogin;
  }

  constructor(private router: Router) {}

  onSubmit() {
    // Placeholder: Add authentication logic here
    this.alertMessage = this.isLogin ? 'Login successful! Welcome back.' : 'Registration successful! Welcome to Foodie.';
    this.showAlert = true;
    setTimeout(() => {
      this.showAlert = false;
      this.router.navigate(['/dashboard']);
    }, 1600);
  }
}
