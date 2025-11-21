import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-disenio-estetico-minamilista-good',
  imports: [],
  templateUrl: './disenio-estetico-minamilista-good.html',
  styleUrl: './disenio-estetico-minamilista-good.css',
})
export class DisenioEsteticoMinamilistaGood {
  avanzado = signal(false);

  toggleAvanzado() {
    this.avanzado.update((v) => !v);
  }
}
