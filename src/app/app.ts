import { Component, signal } from '@angular/core';
import { Header } from './Layout/header/header';
import { Footer } from './Layout/footer/footer';
import { Home } from './Pages/home/home';
import { Feature } from './Pages/feature/feature';
import { About } from './Pages/about/about';
import { Pricing } from './Pages/pricing/pricing';
import { Contact } from './Pages/contact/contact';
import { Clients } from './Pages/clients/clients';
import { Binding } from './Pages/binding/binding';

@Component({
  imports: [Header, Footer, Home, Feature, About, Pricing, Contact, Clients, Binding],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Dalil_Academy');
}
