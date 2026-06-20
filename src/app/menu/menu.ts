import { Component } from '@angular/core';
import { Favorito } from '../services/favorito';

@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu {
  constructor(private favorito: Favorito){
  }

  get totalFavoritos(): number {
    return this.favorito.getFavoritos().length;
  }
}
