import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Main } from './main/main';

const routes: Routes = [
  //Ruta por defecto redirige a /juegos
  { path: '', redirectTo: '/juegos', pathMatch: 'full' },

  //Zona de juegos (contiene listado y favorito)
  { path: 'juegos', component: Main },

  //Cualquier ruta no existente -> redirige a /juegos
  {path:'**', redirectTo: '/juegos' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
