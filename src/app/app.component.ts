import { Component } from '@angular/core';

import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'WebAppTienda';

  //Aqui va la logica del componente
  //Inyeccion de dependencia
  constructor(private router:Router){}

  abrirCompMostrar(){
    this.router.navigate(["mostrar"]);
  }

  abrirCompGuardar(){
    this.router.navigate(["guardar"]);
  }
} 
