import { Component } from '@angular/core';

@Component({
  selector: 'app-estado-sistema-bad',
  imports: [],
  templateUrl: './estado-sistema-bad.html',
  styleUrl: './estado-sistema-bad.css',
})
export class EstadoSistemaBad {
  selectedFile: File | null = null;

  onFileSelect(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadFile() {
    if (!this.selectedFile) return;

    // Simula subida - SIN FEEDBACK AL USUARIO
    setTimeout(() => {
      console.log('Archivo subido');
    }, 3000);
  }
}
