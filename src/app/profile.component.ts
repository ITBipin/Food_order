import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="profile-container"><h2>Profile</h2><p>Your profile details will appear here.</p></div>`,
  // styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {}
