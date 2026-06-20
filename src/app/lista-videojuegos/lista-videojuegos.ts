import { Component, EventEmitter, Input, Output } from '@angular/core';
import { dataGame } from '../Model/dataGame';

@Component({
  selector: 'app-lista-videojuegos',
  standalone: false,
  templateUrl: './lista-videojuegos.html',
  styleUrl: './lista-videojuegos.scss',
})
export class ListaVideojuegos {

  public title: string = 'LISTA DE VIDEOJUEGOS';

  @Input() listaJuegos: dataGame[] = [];
  @Output() addFavorito = new EventEmitter<any>();

  busqueda: string = '';
  vista: 'lista' | 'grid' = 'lista';

  get juegosFiltrados(): dataGame[] {
    return this.listaJuegos.filter(juego => 
      juego.nombreJuego
        .toLowerCase()
        .includes(this.busqueda.toLowerCase())
    );
      
  }

  clickAddFavorito(song: dataGame, index: number) {
    const element = { item: song, indice: index };
    this.addFavorito.emit(element);
  }

}