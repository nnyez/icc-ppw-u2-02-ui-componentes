import { Component } from '@angular/core';

@Component({
  selector: 'app-flexibilidad-eficiencia-bad',
  imports: [],
  templateUrl: './flexibilidad-eficiencia-bad.html',
  styleUrl: './flexibilidad-eficiencia-bad.css',
})
export class FlexibilidadEficienciaBad {
mensaje = '';

  enviar() {
    console.log('Mensaje enviado:', this.mensaje);
  }
}
