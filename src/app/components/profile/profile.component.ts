import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [HttpClientModule, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {
  @ViewChild('bankTransferModal') bankTransferModal!: ElementRef<HTMLDialogElement>;

  transfer_amount: number = 0;

  constructor(private http: HttpClient) {}

  bankTransfer() {
    if (!this.transfer_amount || this.transfer_amount <= 19) {
      alert('Please the amount not less than 20pesos.');
      return;
    }

    this.http
      .post<any>('http://localhost:8080/api/payments/create-checkout', { transfer_amount: this.transfer_amount })
      .subscribe({
        next: (res) => {
          const checkoutUrl = res?.data?.attributes?.checkout_url;
          if (checkoutUrl) {
            window.location.href = checkoutUrl;
          }
        },
        error: (err) => {
          console.error('Error creating checkout:', err);
          alert('Something went wrong while creating checkout session.');
        },
      });
  }

  loading = false;
  openModalBankTransfer() {
    this.bankTransferModal.nativeElement.showModal();
  }
  closeModalBankTransfer() {
    this.bankTransferModal?.nativeElement?.close();
  }
}
