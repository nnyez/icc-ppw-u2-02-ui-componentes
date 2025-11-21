import { Component } from '@angular/core';
import { HeaderHeuristicaComponent } from "../header-heuristica/header-heuristica";
import { AyudaDocumentacionBad } from "./Components/ayuda-documentacion-bad/ayuda-documentacion-bad";
import { AyudaDocumentacionGood } from "./Components/ayuda-documentacion-good/ayuda-documentacion-good";

@Component({
  selector: 'app-ayuda-documentacion',
  imports: [HeaderHeuristicaComponent, AyudaDocumentacionBad, AyudaDocumentacionGood],
  templateUrl: './ayuda-documentacion.html',
  styleUrl: './ayuda-documentacion.css',
})
export class AyudaDocumentacion {

}
