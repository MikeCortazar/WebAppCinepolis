import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MostrarComponent } from './Vistas/mostrar/mostrar.component';
import { GuardarComponent } from './Vistas/guardar/guardar.component';
import { EditarComponent } from './Vistas/editar/editar.component';
import { EliminarComponent } from './Vistas/eliminar/eliminar.component';

//Se agraga import manualmente
import { HttpClientModule} from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
@NgModule({
  declarations: [
    AppComponent,
    MostrarComponent,
    GuardarComponent,
    EditarComponent,
    EliminarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,//Para consumir los servicios utilizando Http
    FormsModule, //Para que los formularios sean dinamicos
    ReactiveFormsModule //Para formularios con validaciones
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
