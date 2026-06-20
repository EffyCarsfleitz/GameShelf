import { Component } from '@angular/core';
import { dataGame } from '../Model/dataGame';
import mockDatosJuegos from '../../assets/mockGame';
import { Favorito } from '../services/favorito';

@Component({
  selector: 'app-main',
  standalone: false,
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {

  public listaJuegos: dataGame[] = [];
  public favouriteList: dataGame [] = [];

  constructor(private favorito: Favorito){
    this.listaJuegos = this.favorito.getGame();
    this.favouriteList = this.favorito.getFavoritos();
  }

  addGameToFavourite(datos:any){
    this.favorito.addSongFavourite(datos);
  }

  removeGameFromFvavourite(datos:any){
    this.favorito.removeSongFromFavourite(datos);
  }

}
