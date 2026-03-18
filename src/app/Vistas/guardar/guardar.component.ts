import { Productos } from './../../Modelo/Productos';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ServicioService } from 'src/app/Controlador/servicio.service';

@Component({
  selector: 'app-guardar',
  templateUrl: './guardar.component.html',
  styleUrls: ['./guardar.component.css']
})
export class GuardarComponent {

  //Inyeccion de dependencias -- servicio
  constructor(private servicio:ServicioService, private router:Router){}

  producto:Productos = new Productos();

  guardar(){
    this.servicio.guardarRegistros(this.producto).subscribe(data=>{
      alert("se guardo");
      this.router.navigate(["mostrar"]);
    })
  }
}

