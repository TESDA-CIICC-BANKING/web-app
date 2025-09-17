import { CommonModule } from '@angular/common';
import {
  Component,
  ContentChildren,
  Directive,
  EventEmitter,
  Input,
  Output,
  QueryList,
  SimpleChanges,
  TemplateRef,
} from '@angular/core';

export interface TableColumn {
  header: string;
  key?: string;
  class?: string;
  type?: 'text' | 'date' | 'number' | 'shortTime' | 'fullDate' | 'dateTime' | 'medium' | 'strong' | 'currency'; 
  digits?: string; 
  dateFormat?: string; 
  timezone?: string; 
}

@Directive({
  selector: 'ng-template[appCell]',
  standalone: true,
})
export class AppCellTemplateDirective {
  @Input('appCell') key!: string;
  constructor(public tpl: TemplateRef<any>) {}
}

@Component({
  selector: 'app-table',
  imports: [CommonModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() items: any[] = [];
  @Input() ariaLabel?: string;

  @Input() page: number = 1;
  @Input() totalPages: number = 1;
  @Input() totalRecords?: number;
  paginationRange: (number | string)[] = [];

  @Output() pageChange = new EventEmitter<number>();

  @Output() rowClick = new EventEmitter<{ item: any; index: number }>();

  @ContentChildren(AppCellTemplateDirective)
  templates!: QueryList<AppCellTemplateDirective>;
  templateMap = new Map<string, TemplateRef<any>>();

  ngAfterContentInit() {
    const rebuild = () => {
      this.templateMap.clear();
      this.templates?.forEach((t) => this.templateMap.set(t.key, t.tpl));
    };
    rebuild();
    this.templates.changes.subscribe(rebuild);
  }

  trackByHeader = (_: number, col: TableColumn) => col.key ?? col.header;
  trackByRow = (_: number, row: any) => row?.id ?? row;

  onRowClick(item: any, index: number) {
    this.rowClick.emit({ item, index });
  }

  ngOnChanges(changes: SimpleChanges) {
    if ('page' in changes || 'totalPages' in changes) {
      this.paginationRange = this.getPaginationRange(this.page, this.totalPages);
    }
  }

  changePage(newPage: number): void {
    if (newPage >= 1 && newPage <= this.totalPages && newPage !== this.page) {
      this.pageChange.emit(newPage);
    }
  }

  getPaginationRange(current: number, total: number): (number | string)[] {
    const delta = 2, range: (number | string)[] = [];
    for (let i = Math.max(2, current - delta); i <= Math.min(total - 1, current + delta); i++) range.push(i);
    if (current - delta > 2) range.unshift('...');
    if (current + delta < total - 1) range.push('...');
    range.unshift(1);
    if (total > 1) range.push(total);
    return Array.from(new Set(range));
  }

  isNumber(v: string | number): v is number { return typeof v === 'number'; }
}
