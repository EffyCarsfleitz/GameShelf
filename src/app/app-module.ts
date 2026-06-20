import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Menu } from './menu/menu';
import { ListaVideojuegos } from './lista-videojuegos/lista-videojuegos';
import { ListaFavoritos } from './lista-favoritos/lista-favoritos';
import { Main } from './main/main';
import { FormsModule } from '@angular/forms';
import { Tarjeta } from './tarjeta/tarjeta';

@NgModule({
  declarations: [App, Menu, ListaVideojuegos, ListaFavoritos, Main, Tarjeta],
  imports: [BrowserModule, AppRoutingModule, FormsModule, CommonModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}