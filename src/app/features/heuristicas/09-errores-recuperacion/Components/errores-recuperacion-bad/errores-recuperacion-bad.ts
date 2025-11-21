import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-errores-recuperacion-bad',
  imports: [],
  templateUrl: './errores-recuperacion-bad.html',
  styleUrl: './errores-recuperacion-bad.css',
})
export class ErroresRecuperacionBad {
  user = '';
  password = '';
  error = signal(false);

  login() {
    this.error.set(true);
    console.error('ERROR 401 - BAD CREDENTIALS');
  }
}
