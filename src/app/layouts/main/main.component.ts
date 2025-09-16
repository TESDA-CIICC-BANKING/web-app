import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { themeChange } from 'theme-change';
import { FormsModule } from '@angular/forms';
import { NavItem } from '../../interfaces/nav-item';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  heroUser,
  heroBars3,
  heroHome,
  heroIdentification,
  heroMoon,
  heroSun,
  heroDocumentText,
  heroUserGroup,
  heroChartBar,
  heroChevronDown,
  heroChevronRight,
  heroUserCircle,
  heroCalendarDateRange,
  heroMapPin,
} from '@ng-icons/heroicons/outline';

@Component({
  selector: 'app-main',
  imports: [RouterOutlet, RouterModule, FormsModule, CommonModule, NgIcon],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css',
  viewProviders: [
    provideIcons({
      heroUser,
      heroBars3,
      heroHome,
      heroIdentification,
      heroMoon,
      heroSun,
      heroDocumentText,
      heroUserGroup,
      heroChartBar,
      heroChevronDown,
      heroChevronRight,
      heroUserCircle,
      heroCalendarDateRange,
      heroMapPin,
    }),
  ],
})
export class MainComponent {
  currentTheme: string = 'light';
  daisyThemes = [
    'light',
    'dark',
    'acid',
    'aqua',
    'autumn',
    'black',
    'bumblebee',
    'business',
    'coffee',
    'corporate',
    'cupcake',
    'cmyk',
    'cyberpunk',
    'dracula',
    'emerald',
    'fantasy',
    'forest',
    'garden',
    'halloween',
    'lemonade',
    'lofi',
    'luxury',
    'night',
    'pastel',
    'retro',
    'synthwave',
    'valentine',
    'winter',
    'wireframe',
  ];
  navItems: NavItem[] = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: 'heroHome',
      roles: ['admin'],
    },
  ];

  user = {
    id: 1,
    name: 'John Doe',
    account_type: 'admin', 
  };
  
  async ngOnInit() {
    themeChange(false);

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      this.currentTheme = savedTheme;
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  }

  onThemeChange(event: Event) {
    const theme = (event.target as HTMLSelectElement).value;
    this.currentTheme = theme;
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }
}
