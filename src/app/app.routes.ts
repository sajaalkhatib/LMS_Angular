import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { Feature } from './Pages/feature/feature';
import { About } from './Pages/about/about';
import { Pricing } from './Pages/pricing/pricing';
import { Contact } from './Pages/contact/contact';
import { Clients } from './Pages/clients/clients';
import { Binding } from './Pages/binding/binding';
import { Courses } from './Pages/courses/courses';
import { Task1 } from './Pages/task1/task1';
import { NotFount } from './Pages/not-fount/not-fount';
import { CoursesDetails } from './Pages/courses-details/courses-details';

export const routes: Routes = [
  {path: '', redirectTo: 'home', pathMatch: 'full'},
  {path: 'home', component: Home},
  {path: 'feature', component: Feature},
  {path: 'about', component: About},
  {path: 'pricing', component: Pricing},
  {path: 'contact', component: Contact},
  {path: 'clients', component: Clients},
  {path: 'binding', component: Binding},
  {path: 'courses', component: Courses},
  {path:'courses/:id', component: CoursesDetails},
  {path: 'task1', component: Task1},
  {path: '**', component: NotFount} // Wildcard route for a 404 page,
];
