import { Component } from '@angular/core';
import { HeaderHeuristicaComponent } from "../header-heuristica/header-heuristica";
import { PrevencionErroresBad } from "./Components/prevencion-errores-bad/prevencion-errores-bad";
import { PrevencionErroresGood } from "./Components/prevencion-errores-good/prevencion-errores-good";

@Component({
  selector: 'app-prevencion-errores',
  imports: [HeaderHeuristicaComponent, PrevencionErroresBad, PrevencionErroresGood],
  templateUrl: './prevencion-errores.html',
  styleUrl: './prevencion-errores.css',
})
export class PrevencionErrores {

}
