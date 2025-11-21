import { Component } from '@angular/core';

@Component({
  selector: 'app-control-libertad-bad02',
  imports: [],
  templateUrl: './control-libertad-bad02.html',
  styleUrl: './control-libertad-bad02.css',
})
export class ControlLibertadBad02 {
  nombre = '';
  email = '';
  password = '';

  onSubmit() {
    // Simula proceso que toma tiempo - SIN FEEDBACK
    setTimeout(() => {
      console.log('Usuario registrado');
    }, 3000);
  }
}
