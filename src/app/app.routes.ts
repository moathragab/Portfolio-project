import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'البورتفوليو الشخصي'
  },
  {
    path: 'demos/smart-analytics',
    loadComponent: () =>
      import('./demos/smart-analytics/smart-analytics').then(m => m.SmartAnalyticsComponent),
    title: 'لوحة تحكم تحليلات ذكية — معاينة'
  },
  {
    path: 'demos/modern-ecommerce',
    loadComponent: () =>
      import('./demos/modern-ecommerce/modern-ecommerce').then(m => m.ModernEcommerceComponent),
    title: 'متجر إلكتروني عصري — معاينة'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
