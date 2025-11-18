import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  isLogged = false;

  constructor(private router: Router) {}

  irMenu() {
    this.router.navigate(['/cliente/menu']);
  }

  irPedido() {
    this.router.navigate(['/cliente/pedido']);
  }
}
