import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-mundo-real-good',
  imports: [],
  templateUrl: './mundo-real-good.html',
  styleUrl: './mundo-real-good.css',
})
export class MundoRealGood {
  lastOperation = signal('');

  executeOperation(action: string) {
    this.lastOperation.set(action);
  }
}
