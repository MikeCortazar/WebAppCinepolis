import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Productos } from '../Modelo/Productos';

@Injectable({
  providedIn: 'root'
})
export class ServicioService {
  //Inyeccion de dependencias
  constructor(private http:HttpClient) { 

  }
  //Invocar el recurso o la url
  private urlMostrar='http://localhost:9000/api/v1/mostrar';

  mostrarRegistros(){
    //Ajax metodologia de trabajo asincrono para comunicar clie-serv
    return this.http.get<Productos[]>(this.urlMostrar);

  }

  private urlGuardar='http://localhost:9000/api/v1/guardar';

  guardarRegistros(producto:Productos){
    return this.http.post(this.urlGuardar,producto,{responseType:'text'})
  }

  private urlBuscar='http://localhost:9000/api/v1/buscar';

  buscarRegistro(producto : Productos){
    return this.http.post<Productos>(this.urlBuscar, producto)
  }

  private urlEditar='http://localhost:9000/api/v1/editar';

  editarRegistro(producto:Productos){
    return this.http.put(this.urlEditar,producto, {responseType:'text'});
  }

  private urlEliminar='http://localhost:9000/api/v1/eliminar';

  eliminarRegistro(producto:Productos){
    return this.http.post(this.urlEliminar,producto,{responseType:"text"});
  }
}
