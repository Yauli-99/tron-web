import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <nav class="navbar navbar-dark bg-dark px-3">
      <a class="navbar-brand" href="#">TRON WEB</a>

      <div>
        <a class="btn btn-outline-light me-2" routerLink="/">Home</a>
        <a class="btn btn-outline-light me-2" routerLink="/login">Login</a>
        <a class="btn btn-outline-light me-2" routerLink="/contacto">Contacto</a>
        <a class="btn btn-outline-light" routerLink="/carrito">Carrito</a>
      </div>
    </nav>

    <div class="container mt-4">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {}
