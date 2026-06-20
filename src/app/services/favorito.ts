import { Injectable } from '@angular/core';
import { dataGame } from '../Model/dataGame';
import mockDatosJuegos from '../../assets/mockGame';

@Injectable({
  providedIn: 'root',
})
export class Favorito {

  public listaJuegos: dataGame[] = [];
  public favouriteList: dataGame[] = [];

  private readonly STORAGE_KEY = 'gameshelf_favoritos';

  constructor() {
    this.listaJuegos = mockDatosJuegos.map(j => ({ ...j, favorito: false }));
    this.cargarFavoritos();
  }

  private cargarFavoritos(): void {
    const datos = localStorage.getItem(this.STORAGE_KEY);
    if (!datos) return;

    const nombres: string[] = JSON.parse(datos);
    nombres.forEach(nombre => {
      const index = this.listaJuegos.findIndex(j => j.nombreJuego === nombre);
      if (index !== -1) {
        this.listaJuegos[index].favorito = true;
        this.favouriteList.push(this.listaJuegos[index]);
      }
    });
  }

  private guardarFavoritos(): void {
    const nombres = this.favouriteList.map(j => j.nombreJuego);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(nombres));
  }

  getGame(): dataGame[] {
    return this.listaJuegos;
  }

  getFavoritos(): dataGame[] {
    return this.favouriteList;
  }

  addSongFavourite(element: any): void {
    this.listaJuegos[element.indice].favorito = true;
    this.favouriteList.push(element.item);
    this.guardarFavoritos();
  }

  removeSongFromFavourite(datos: any): void {
    this.favouriteList.splice(datos.indice, 1);
    const index = this.listaJuegos.findIndex(x => x.nombreJuego === datos.item.nombreJuego);
    if (index !== -1) {
      this.listaJuegos[index].favorito = false;
    }
    this.guardarFavoritos();
  }

}