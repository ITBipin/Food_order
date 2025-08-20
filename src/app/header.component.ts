import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  search = '';
  constructor(private router: Router) {}

  onSearch() {
    // Navigate to item-list with search query param
    this.router.navigate(['/dashboard/item-list'], {
      queryParams: { search: this.search.trim() }
    });
  }
}
