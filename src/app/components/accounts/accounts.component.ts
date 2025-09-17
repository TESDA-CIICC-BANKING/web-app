import { Component } from '@angular/core';
import {
  AppCellTemplateDirective,
  TableComponent,
  TableColumn,
} from '../../layouts/table/table.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroEye } from '@ng-icons/heroicons/outline';

@Component({
  selector: 'app-accounts',
  imports: [
    TableComponent,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
    NgIcon,
    AppCellTemplateDirective,
  ],
  templateUrl: './accounts.component.html',
  styleUrl: './accounts.component.css',
  viewProviders: [
    provideIcons({
      heroEye,
    }),
  ],
})
export class AccountsComponent {
  page = 1;
  limit = 10;
  total = 0;
  totalPages = 1;

  accounts = [
    {
      card_num: '11001',
      full_name: 'John Doe',
      email: 'john.doe@email.com',
      contact: '+63 912 345 6789',
      date: '2025-09-10',
      status: 'Pending',
    },
    {
      card_num: '110012',
      full_name: 'Jane Smith',
      email: 'jane.smith@email.com',
      contact: '+63 917 123 4567',
      date: '2025-09-11',
      status: 'Pending',
    },
    {
      card_num: '110013',
      full_name: 'Michael Reyes',
      email: 'michael.reyes@email.com',
      contact: '+63 915 222 3333',
      date: '2025-09-12',
      status: 'Pending',
    },
    {
      card_num: '110014',
      full_name: 'Anna Cruz',
      email: 'anna.cruz@email.com',
      contact: '+63 927 987 6543',
      date: '2025-09-13',
      status: 'Pending',
    },
    {
      card_num: '110015',
      full_name: 'Carlos Mendoza',
      email: 'carlos.mendoza@email.com',
      contact: '+63 918 654 3210',
      date: '2025-09-14',
      status: 'Pending',
    },
  ];

  changePage(newPage: number): void {
    if (newPage >= 1 && newPage <= this.totalPages && newPage !== this.page) {
      this.page = newPage;
      this.accounts;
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
    { header: 'Card #', key: 'card_num', type: 'strong' },
    { header: 'Full Name', key: 'full_name', type: 'strong' },
    { header: 'Email', key: 'email', type: 'strong' },
    { header: 'Contact', key: 'contact', type: 'text' },
    { header: 'Created At', key: 'date', type: 'fullDate' },
    { header: 'Status', key: 'status', type: 'text' },
    { header: 'Action', key: 'action', type: 'text' },
  ];
}
