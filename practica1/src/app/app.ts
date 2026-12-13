import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header1 } from './header1/header1';
import { FormsModule } from '@angular/forms';
import { Qualification } from './qualification/qualification';

@Component({
  imports: [RouterOutlet, Header1, FormsModule, Qualification],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  //Propiedades o atributos
  protected readonly title = signal('Propiedad Interpolada');
  protected valor:number= 40;
  protected bidireccional: string = "Ejemplo de bidereccionalidad";

  // Constructores
  constructor(){

  }


  protected saludar():void{

    console.info("Información por consola");
    alert("¡Hola!, Te saludo");

  }

}
