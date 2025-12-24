import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedService } from '../shared.service';
import { GetTicket } from '../models/GetTicket';

@Component({
  selector: 'app-get-ticket',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './get-ticket.component.html',
  styleUrls: ['./get-ticket.component.scss']
})
export class GetTicketComponent {

  tickets: GetTicket[] = [];
  loading = true;
  error = '';
  selectedTicketId: number | null = null; // Track which ticket details to show

  constructor(private sharedService: SharedService) {
    this.loadTickets();
  }

  loadTickets() {
    this.sharedService.GetTicket().subscribe({
      next: (res: any[]) => {
        this.tickets = res.map(t => ({
          Id: t.id,       // map lowercase to uppercase if API returns lowercase
          Title: t.title,
          Name: t.name,
          Email: t.email,
          Description: t.description
        }));
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load tickets';
        this.loading = false;
      }
    });
  }

  toggleDetails(ticketId: number) {
    this.selectedTicketId = this.selectedTicketId === ticketId ? null : ticketId;
  }
}
