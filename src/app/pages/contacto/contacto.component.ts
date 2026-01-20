import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductosService } from '../../services/productos.service';

@Component({
  standalone: true,
  selector: 'app-contacto',
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.html',
  styleUrls: ['./contacto.css']
})
export class ContactoComponent {

  mensaje = '';
  ok = false;

  constructor(private api: ProductosService) {}

  enviar(): void {
    this.api.crearProductoExtra({ mensaje: this.mensaje })
      .subscribe(() => {
        this.ok = true;
        this.mensaje = '';
      });
  }
}
