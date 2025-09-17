import { Component } from '@angular/core';

@Component({
  selector: 'app-error-not-found',
  imports: [],
  templateUrl: './error-not-found.component.html',
  styleUrl: './error-not-found.component.css'
})
export class ErrorNotFoundComponent {
  currentTheme: string = 'light';
  async ngOnInit() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      this.currentTheme = savedTheme;
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  }
}
