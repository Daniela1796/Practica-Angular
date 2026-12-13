import { Component, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export class Jugador {
  constructor(
    public readonly nombre: string,
    public readonly apellidos: string,
    public readonly numeroJugado: string,
  ) {}

  get nombreCompleto(): string {
    return `${this.nombre.trim()} ${this.apellidos.trim()}`;
  }

  esGanador(numeroLoteria: string): boolean {
    return this.numeroJugado === numeroLoteria && numeroLoteria !== '';
  }
}

/*export interface Jugador {
  nombre: string;
  apellidos: string;
  numeroJugado: string;
}*/

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-jugadores',
  styleUrl: './jugadores.css',
  templateUrl: './jugadores.html',
})
export class Jugadores {
  private readonly jugadores = signal<Jugador[]>([]);

  protected nombre: string = '';
  protected apellidos: string = '';
  protected numeroJugado: string = '';

  readonly enviarJugadores = output<Jugador[]>();

  protected agregarJugador(): void {

    const nuevoJugador = new Jugador(this.nombre, this.apellidos, this.numeroJugado);

    this.jugadores.update((lista) => [...lista, nuevoJugador]);

    this.nombre = '';
    this.apellidos = '';
    this.numeroJugado = '';

    this.enviarJugadores.emit(this.jugadores());
    console.log('Se agrega un jugador nuevo', this.jugadores());
  }
}
