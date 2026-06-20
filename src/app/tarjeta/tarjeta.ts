import { Component, EventEmitter, Input, Output } from '@angular/core';
import { dataGame } from '../Model/dataGame';

@Component({
  selector: 'app-tarjeta',
  standalone: false,
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.scss'
})
export class Tarjeta {

  @Input() item!: dataGame;
  @Input() indice!: number;
  @Input() modo!: 'catalogo' | 'favoritos';

  @Output() accion = new EventEmitter<{ item: dataGame, indice: number }>();

  clickAccion(): void {
    this.accion.emit({ item: this.item, indice: this.indice });
  }

}