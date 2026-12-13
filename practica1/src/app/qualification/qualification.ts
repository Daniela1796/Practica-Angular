import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-qualification',
  styleUrl: './qualification.css',
  templateUrl: './qualification.html',
})

export class Qualification {

  protected valor:number;

  constructor(){
    this.valor = -1;
  }

  
}
