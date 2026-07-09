import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  NavigationEnd,
  Router,
  RouterOutlet
} from '@angular/router';

import { filter } from 'rxjs/operators';

import { Navbar } from './shared/navbar/navbar';
import { Loading } from './shared/loading/loading';
import { LoadingService } from './services/loading';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Navbar,
    Loading,
    CommonModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

  showUserLayout: boolean = true;

  constructor(
    public loadingService: LoadingService,
    private router: Router
  ) {

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(() => {

        this.showUserLayout = !this.router.url.startsWith('/admin');

      });

  }

}