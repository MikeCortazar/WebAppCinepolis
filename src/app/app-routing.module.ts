import { NgModule, Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MostrarComponent } from './Vistas/mostrar/mostrar.component';
import { GuardarComponent } from './Vistas/guardar/guardar.component';
import { EditarComponent } from './Vistas/editar/editar.component';

//Un arreglo de rutas que necesitamos para navegar de un componente a otro
const routes: Routes = [
  {path: 'mostrar', component:MostrarComponent},
  {path: 'guardar', component:GuardarComponent},
  {path: 'editar', component:EditarComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
