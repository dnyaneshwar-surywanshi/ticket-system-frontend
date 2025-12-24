import { Routes } from '@angular/router';
import { TicketFormComponent } from './ticket-form/ticket-form.component';
import { GetTicketComponent } from './get-ticket/get-ticket.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: '/admin', pathMatch: 'full' },
  { path: 'admin', component: AdminDashboardComponent },
  { path: 'ticket', component: TicketFormComponent },
  { path: 'get-ticket', component: GetTicketComponent },
];
