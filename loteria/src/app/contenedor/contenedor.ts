import { Component, output, signal } from '@angular/core';
import { BalotaComponent } from '../balota/balota';

@Component({
  imports: [BalotaComponent],
  selector: 'app-contenedor',
  styleUrl: './contenedor.css',
  templateUrl: './contenedor.html',
})
export class Contenedor {

  readonly enviarNumero = output<string>();

  protected readonly number1 = signal(0);
  protected readonly number2 = signal(0);
  protected readonly number3 = signal(0);
  protected readonly number4 = signal(0);
  protected readonly number5 = signal(0);
  protected readonly numberWin = signal('');


  private getNumberPlaying(): number{
    let myNumber: number;
    myNumber = (Math.trunc(Math.random()*9)-1)+1;
    if (myNumber<0) myNumber=0;
    return myNumber; 
  }

  protected playLotery():void{
    this.number1.set(this.getNumberPlaying());
    this.number2.set(this.getNumberPlaying());
    this.number3.set(this.getNumberPlaying());
    this.number4.set(this.getNumberPlaying());
    this.number5.set(this.getNumberPlaying());

    
    const numero = `${this.number1()}${this.number2()}${this.number3()}${this.number4()}${this.number5()}`;
    this.numberWin.set(`El numero ganador es: ${this.number1()} ${this.number2()} ${this.number3()} ${this.number4()} ${this.number5()}`);
    this.enviarNumero.emit(numero);
  }
 
}


