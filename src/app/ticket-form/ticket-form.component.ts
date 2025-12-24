import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { SharedService } from '../shared.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ticket-form.component.html',
  styleUrls: ['./ticket-form.component.scss'],
})
export class TicketFormComponent {

  constructor(private sharedService: SharedService, private router: Router) {}

  ticketForm = new FormGroup({
    title: new FormControl('', [
      Validators.required,
      Validators.maxLength(15),
      Validators.pattern(/^[a-zA-Z0-9 ]+$/) // letters and numbers only
    ]),
    name: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[a-zA-Z ]+$/) // alphabets only
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    description: new FormControl('', [
      Validators.required,
      Validators.maxLength(1200) // approx 200 words
    ]),
  });

  submitTicket() {
  // Mark all fields as touched so validation messages appear
  this.ticketForm.markAllAsTouched();

  if (this.ticketForm.invalid) {
    this.showPopup('Please enter valid data', 'error');
    return; // stop submission
  }

  // If valid, proceed
  const { title, name, email, description } = this.ticketForm.value;

  this.sharedService.AddTicket(title!, name!, email!, description!).subscribe({
    next: () => {
      this.showPopup('Ticket Submitted Successfully', 'success');
      this.ticketForm.reset();
      setTimeout(() => this.router.navigate(['/admin']), 500);
    },
    error: () => this.showPopup('Ticket Not Submitted', 'error'),
  });
}


 showPopup(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'error'): void {
  const toastContainer = document.getElementById('toast-container');
  if (!toastContainer) return;

  const toast = document.createElement('div');
  toast.classList.add('custom-toast', type);
  toast.innerText = message;

  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 2700);
}

}
