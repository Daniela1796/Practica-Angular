import { Component, input, Input } from '@angular/core';


@Component({
  imports: [],
  selector: 'app-balota',
  styleUrl: './balota.css',
  templateUrl: './balota.html',
})
export class BalotaComponent {

  readonly valor = input<number>(0);
}

