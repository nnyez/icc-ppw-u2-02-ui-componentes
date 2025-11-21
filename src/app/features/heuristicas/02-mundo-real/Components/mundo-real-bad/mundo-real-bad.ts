import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-mundo-real-bad',
  imports: [],
  templateUrl: './mundo-real-bad.html',
  styleUrl: './mundo-real-bad.css',
})
export class MundoRealBad {
  lastOperation = signal('');

  executeOperation(op: string) {
    this.lastOperation.set(`Ejecutado: ${op}`);
  }
}
