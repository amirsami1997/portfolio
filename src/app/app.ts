import { Component, signal } from '@angular/core';
import { Header } from './layouts/header/header';
import { HomePage } from './features/home/pages/home-page/home-page';
import { Footer } from './layouts/footer/footer';

@Component({
  imports: [Header, HomePage, Footer],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Amir Sami');
}
