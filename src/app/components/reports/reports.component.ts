import { Component } from '@angular/core';
import {
  AppCellTemplateDirective,
  TableComponent,
  TableColumn,
} from '../../layouts/table/table.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reports',
  imports: [
    TableComponent,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
  ],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css',
})
export class ReportsComponent {
  page = 1;
  limit = 10;
  total = 0;
  totalPages = 1;

  reports = [
    {
      transaction_num: '11001',
      full_name: 'John Doe',
      email: 'john.doe@email.com',
      category: 'Deposit',
      amount: '50000.00',
      sent_to: 'CIICC BANK SYSTEM',
      date: '2025-09-16 14:35:00',
    },
  ];

  changePage(newPage: number): void {
    if (newPage >= 1 && newPage <= this.totalPages && newPage !== this.page) {
      this.page = newPage;
      this.reports;
    }
  }

  columns: TableColumn[] = [
    { header: 'Transaction #', key: 'transaction_num', type: 'strong' },
    { header: 'Full Name', key: 'full_name', type: 'strong' },
    { header: 'Email', key: 'email', type: 'strong' },
    { header: 'Category', key: 'category', type: 'text' },
    { header: 'Amount', key: 'amount', type: 'currency' },
    { header: 'To', key: 'sent_to', type: 'text' },
    { header: 'Date', key: 'date', type: 'dateTime' },
  ];
}
