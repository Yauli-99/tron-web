import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductosService } from '../../services/productos.service';

@Component({
  standalone: true,
  selector: 'app-carrito',
  imports: [CommonModule, FormsModule],
  templateUrl: './carrito.html',
  styleUrls: ['./carrito.css']
})
export class CarritoComponent {

  id = 1;
  nombre = '';
  ok = false;

  constructor(private api: ProductosService) {}

  actualizar(): void {
    this.api.actualizarProducto(this.id, { title: this.nombre })
      .subscribe(() => {
        this.ok = true;
        this.nombre = '';
      });
  }
}
