import { Router } from '@angular/router';
import { Productos } from './../../Modelo/Productos';
import { Component } from '@angular/core';
import { ServicioService } from 'src/app/Controlador/servicio.service';

@Component({
  selector: 'app-editar',
  templateUrl: './editar.component.html',
  styleUrls: ['./editar.component.css']
})
export class EditarComponent {

  constructor(private servicio:ServicioService, private router : Router){}

  productoId:Productos=new Productos();

  productoEncont:Productos=new Productos();

  ngOnInit(){

    let id = localStorage.getItem("idProd");

    this.productoId.idProducto=Number(id);

    this.servicio.buscarRegistro(this.productoId).subscribe(data=>{
      this.productoEncont=data;
    })
  }

  editar(){
    this.servicio.editarRegistro(this.productoEncont).subscribe(data=>{
      alert("Se edito");
      this.router.navigate(["mostrar"]);
    })
  }
}
