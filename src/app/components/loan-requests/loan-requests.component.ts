import { Component } from '@angular/core';
import {
  TableComponent,
  TableColumn,
  AppCellTemplateDirective,
} from '../../layouts/table/table.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroDocumentCheck } from '@ng-icons/heroicons/outline';

@Component({
  selector: 'app-loan-requests',
  imports: [
    TableComponent,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
    NgIcon,
    AppCellTemplateDirective,
  ],
  templateUrl: './loan-requests.component.html',
  styleUrl: './loan-requests.component.css',
  viewProviders: [
    provideIcons({
      heroDocumentCheck,
    }),
  ],
})
export class LoanRequestsComponent {
  page = 1;
  limit = 10;
  total = 0;
  totalPages = 1;

  applications = [
    {
      loan_id: 1001,
      account_number: '1002003001',
      full_name: 'Juan Dela Cruz',
      email: 'example1@example.com',
      loan_type: 'Personal Loan',
      amount_requested: 150000.0,
      term_months: 24,
      date_applied: '2025-09-10 10:30:00',
      status: 'Pending',
    },
    {
      loan_id: 1002,
      account_number: '1002003002',
      full_name: 'Maria Santos',
      email: 'example2@example.com',
      loan_type: 'Auto Loan',
      amount_requested: 850000.0,
      term_months: 36,
      date_applied: '2025-09-11 15:45:00',
      status: 'Pending',
    },
    {
      loan_id: 1003,
      account_number: '1002003003',
      full_name: 'Pedro Ramirez',
      email: 'example3@example.com',
      loan_type: 'Housing Loan',
      amount_requested: 2500000.0,
      term_months: 120,
      date_applied: '2025-09-12 09:20:00',
      status: 'Pending',
    },
  ];

  changePage(newPage: number): void {
    if (newPage >= 1 && newPage <= this.totalPages && newPage !== this.page) {
      this.page = newPage;
      this.applications;
    }
  }

  getBadgeClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'badge badge-soft badge-warning';
      default:
        return 'badge badge-soft badge-ghost';
    }
  }
  columns: TableColumn[] = [
    { header: 'LID', key: 'loan_id', type: 'text' },
    { header: 'Card #', key: 'account_number', type: 'text' },
    { header: 'Full Name', key: 'full_name', type: 'text' },
    { header: 'Loan Type', key: 'loan_type', type: 'text' },
    { header: 'Amount', key: 'amount_requested', type: 'currency' },
    { header: 'Terms (Months)', key: 'term_months', type: 'text' },
    { header: 'Date', key: 'date_applied', type: 'dateTime' },
    { header: 'Status', key: 'status', type: 'text' },
    { header: 'Action', key: 'action', type: 'text' },
  ];
}
