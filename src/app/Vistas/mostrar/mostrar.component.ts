import { Router } from '@angular/router';
import { Productos } from './../../Modelo/Productos';
import { ServicioService } from './../../Controlador/servicio.service';
import { Component } from '@angular/core';


@Component({
  selector: 'app-mostrar',
  templateUrl: './mostrar.component.html',
  styleUrls: ['./mostrar.component.css']
})
export class MostrarComponent {
  //Realizar la inyeccion de dependencias
  constructor(private servicio:ServicioService, private router: Router){}
  //Variable globalde tipo collection
  registrosBd:Productos[];
    //Todo lo que se agregue aqui se va a ejecutar al cargar el componente
    ngOnInit(){
      //Consumir el servicio-- yaviene la respuesta del servidor
      this.servicio.mostrarRegistros().subscribe(data=>{
        this.registrosBd=data;
    })  
      }

    enviarIdAbrirCompEditar(producto : Productos){
      //localStorage -- Te permtie guardar pares de clave/valor en el navegador. Trabaja solo con cadenas
      //se ocupac cuando queremos enviar informacion de un componente a otro

      localStorage.setItem("idProd",producto.idProducto.toString());
      this.router.navigate(["editar"]);

    }

    eliminar(producto: Productos) {
  // Alerta nativa de confirmación
  if (confirm('¿Estás seguro de que deseas eliminar este registro?')) {
    
    this.servicio.eliminarRegistro(producto).subscribe(data=>{
      this.ngOnInit();
      });

  }
}
  

}
