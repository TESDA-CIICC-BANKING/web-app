import { Component } from '@angular/core';
import {
  AppCellTemplateDirective,
  TableComponent,
  TableColumn,
} from '../../layouts/table/table.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-account-view',
  imports: [
    TableComponent,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
    AppCellTemplateDirective,
  ],
  templateUrl: './account-view.component.html',
  styleUrl: './account-view.component.css',
})
export class AccountViewComponent {
  page = 1;
  limit = 10;
  total = 0;
  totalPages = 1;

  depositsData = [
    {
      date: '2025-09-10',
      amount: '5000.00',
      ref_num: 'DEP-20250912-01',
    },
    {
      date: '2025-09-10',
      amount: '5000.00',
      ref_num: 'DEP-20250914-02',
    },
  ];

  withdrawsData = [
    {
      date: '2025-09-10',
      amount: '2000.00',
      ref_num: 'WDL-20250915-01',
    },
  ];

  loansData = [
    {
      date: '2025-09-10',
      amount: '50000.00',
      status: 'Approved',
    },
    {
      date: '2025-09-10',
      amount: '20000.00',
      status: 'Pending',
    },
  ];

  transferData = [
    {
      date: '2025-09-10',
      amount: '2000.00',
      transfer_to: 'CIICC BANK',
      ref_num: 'TRSFR-20250915-01',
    },
  ];

  changePageDeposit(newPage: number): void {
    if (newPage >= 1 && newPage <= this.totalPages && newPage !== this.page) {
      this.page = newPage;
      this.deposits;
    }
  }

  changePageWithdraw(newPage: number): void {
    if (newPage >= 1 && newPage <= this.totalPages && newPage !== this.page) {
      this.page = newPage;
      this.withdraws;
    }
  }

  changePageLoan(newPage: number): void {
    if (newPage >= 1 && newPage <= this.totalPages && newPage !== this.page) {
      this.page = newPage;
      this.loans;
    }
  }

  changePageTransfer(newPage: number): void {
    if (newPage >= 1 && newPage <= this.totalPages && newPage !== this.page) {
      this.page = newPage;
      this.transfer;
    }
  }

  getBadgeClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'badge badge-soft badge-warning';
      case 'approved':
        return 'badge badge-soft badge-primary';
      default:
        return 'badge badge-soft badge-ghost';
    }
  }
  deposits: TableColumn[] = [
    { header: 'Date', key: 'date', type: 'date' },
    { header: 'Amount', key: 'amount', type: 'currency' },
    { header: 'Reference', key: 'ref_num', type: 'text' },
  ];
  withdraws: TableColumn[] = [
    { header: 'Date', key: 'date', type: 'date' },
    { header: 'Amount', key: 'amount', type: 'currency' },
    { header: 'Reference', key: 'ref_num', type: 'text' },
  ];
  loans: TableColumn[] = [
    { header: 'Date', key: 'date', type: 'date' },
    { header: 'Amount', key: 'amount', type: 'currency' },
    { header: 'Reference', key: 'status', type: 'text' },
  ];
  transfer: TableColumn[] = [
    { header: 'Date', key: 'date', type: 'date' },
    { header: 'Amount', key: 'amount', type: 'currency' },
    { header: 'To', key: 'transfer_to', type: 'text' },
    { header: 'Reference', key: 'ref_num', type: 'text' },
  ];
}
