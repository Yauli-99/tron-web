import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {

  productos = [
    {
      nombre: 'Laptop Lenovo IdeaPad',
      descripcion: 'Laptop ideal para estudios y trabajo diario.',
      precio: 2500,
      imagen: 'https://hiraoka.com.pe/media/catalog/product/1/3/131771_1_2.jpg?quality=85&bg-color=255,255,255&fit=bounds&height=560&width=700&canvas=700:560'
    },
    {
      nombre: 'Mouse Logitech',
      descripcion: 'Mouse inalámbrico ergonómico.',
      precio: 80,
      imagen: 'https://infotech.pe/cdn/shop/files/g502cajawireless.jpg?v=1701187587&width=416'
    },
    {
      nombre: 'Teclado Mecánico',
      descripcion: 'Teclado mecánico RGB para gaming.',
      precio: 220,
      imagen: 'https://hyperpc.ae/images/catalog/accessories/keyboard/hyperx/alloy-origins-60/hyperx-alloy-origins-60.jpg'
    },
    {
      nombre: 'Audífonos Sony',
      descripcion: 'Audífonos con cancelación de ruido.',
      precio: 350,
      imagen: 'https://oechsle.vteximg.com.br/arquivos/ids/20196434-1000-1000/2167852jpg.jpg?v=638699808991170000'
    },
    {
      nombre: 'Monitor Samsung 24"',
      descripcion: 'Monitor Full HD para oficina y diseño.',
      precio: 700,
      imagen: 'https://baetech.pe/cdn/shop/files/LS24R35AFHNXZA20gr-600x317.jpg?v=1704992564&width=1200'
    },
    {
      nombre: 'Disco SSD 1TB',
      descripcion: 'Almacenamiento rápido y confiable.',
      precio: 480,
      imagen: 'https://promart.vteximg.com.br/arquivos/ids/7365022/image-91b60f5766374c60a352b627ba816389.jpg?v=638258464758630000'
    }
  ];
}
