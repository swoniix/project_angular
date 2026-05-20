import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { AboutComponent } from './pages/about/about';
import { MenuComponent } from './pages/menu/menu';
import { ContactsComponent } from './pages/contacts/contacts';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Главная' },
  { path: 'about', component: AboutComponent, title: 'О нас' },
  { path: 'menu', component: MenuComponent, title: 'Меню' },
  { path: 'contacts', component: ContactsComponent, title: 'Контакты' },
  { path: '**', redirectTo: '' }
]