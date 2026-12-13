import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header1',
  styleUrl: './header1.css',
  templateUrl: './header1.html',
})
export class Header1 {

  protected readonly title = signal('Propiedad interpolada');
  protected msn:string = "Soy el componente header1"

}
