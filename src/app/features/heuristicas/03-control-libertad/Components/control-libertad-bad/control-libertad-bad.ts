import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-control-libertad-bad',
  imports: [CommonModule],
  templateUrl: './control-libertad-bad.html',
  styleUrl: './control-libertad-bad.css',
})
export class ControlLibertadBad {
  content = '';
  showModal = signal(false);

  saveText() {
    this.showModal.set(true);
    // Usuario queda atrapado por 5 segundos sin poder cancelar
    setTimeout(() => {
      this.showModal.set(false);
    }, 5000);
  }
}
