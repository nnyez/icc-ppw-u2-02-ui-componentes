import { Component } from '@angular/core';

@Component({
  selector: 'app-prevencion-errores-bad',
  imports: [],
  templateUrl: './prevencion-errores-bad.html',
  styleUrl: './prevencion-errores-bad.css',
})
export class PrevencionErroresBad {
 accountNumber = '';
  amount = '';
  
  transfer() {
    // Sin validaciones - permite errores críticos
    console.log('Transferencia realizada');
  }
}
