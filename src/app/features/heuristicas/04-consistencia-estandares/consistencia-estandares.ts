import { Component } from '@angular/core';
import { HeaderHeuristicaComponent } from "../header-heuristica/header-heuristica";
import { ConsistenciaEstandaresBad } from "./Components/consistencia-estandares-bad/consistencia-estandares-bad";
import { ConsistenciaEstandaresGood } from "./Components/consistencia-estandares-good/consistencia-estandares-good";

@Component({
  selector: 'app-consistencia-estandares',
  imports: [HeaderHeuristicaComponent, ConsistenciaEstandaresBad, ConsistenciaEstandaresGood],
  templateUrl: './consistencia-estandares.html',
  styleUrl: './consistencia-estandares.css',
})
export class ConsistenciaEstandares {

}
