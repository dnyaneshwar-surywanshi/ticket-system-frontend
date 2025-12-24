import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent {

  constructor(private router: Router) {}

  // Navigate to Create Ticket page
  goToCreateTicket() {
    this.router.navigate(['/ticket']);
  }

  // Navigate to Get Tickets page
  goToGetTickets() {
    this.router.navigate(['/get-ticket']);
  }

  
}
