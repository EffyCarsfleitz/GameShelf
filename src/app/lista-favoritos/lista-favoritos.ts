import { Component, EventEmitter, Input, Output } from '@angular/core';
import { dataGame } from '../Model/dataGame';

@Component({
  selector: 'app-lista-favoritos',
  standalone: false,
  templateUrl: './lista-favoritos.html',
  styleUrl: './lista-favoritos.scss',
})
export class ListaFavoritos {
  public title: string="LISTA DE FAVORITOS"

  @Input() listaFavoritos:dataGame[]=[];
  @Output() delFavorito = new EventEmitter<any>()

  clickremoveFavorito(song:dataGame, index:number){
    const element ={
      item:song,
      indice:index
    }
    this.delFavorito.emit(element);
  }
}
