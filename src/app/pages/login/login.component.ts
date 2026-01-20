import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductosService } from '../../services/productos.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  usuario = '';
  password = '';
  ok = false;

  constructor(private api: ProductosService) {}

  login(): void {
    this.api.crearProducto({
      user: this.usuario,
      pass: this.password
    }).subscribe(() => {
      this.ok = true;
      this.usuario = '';
      this.password = '';
    });
  }
}
