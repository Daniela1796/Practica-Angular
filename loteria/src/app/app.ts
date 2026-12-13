//App.ts
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Contenedor } from './contenedor/contenedor';
import { Jugadores, Jugador } from './jugadores/jugadores';

@Component({
  imports: [RouterOutlet,  Contenedor, Jugadores],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})

export class App {
  protected readonly title = signal('Loteria Uniminuto');

  private readonly listaJugadores= signal<Jugador[]>([]);

  protected readonly numeroGanador = signal<string>('');
  protected readonly ganadores = signal<Jugador[]>([]);
  protected readonly busquedaRealizada = signal<boolean>(false);

  protected recibirJugadores(jugadores: Jugador[]): void {
    this.listaJugadores.set(jugadores);
    console.log('Jugadores recibidos en App', this.listaJugadores);
  }

  protected recibirNumeroGanador(numero:string):void{
    this.numeroGanador.set(numero);
    console.log("Número recibido en APP", this.numeroGanador());
  }

  protected buscarGanadores(): void{
    const encontrarJugador = this.listaJugadores()
    .filter(
      Jugador => Jugador.esGanador(this.numeroGanador())
    );

    this.ganadores.set(encontrarJugador);
    this.busquedaRealizada.set(true);
  }
  
}
