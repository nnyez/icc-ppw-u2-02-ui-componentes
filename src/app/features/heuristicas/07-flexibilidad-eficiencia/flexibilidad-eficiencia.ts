import { Component } from '@angular/core';
import { HeaderHeuristicaComponent } from "../header-heuristica/header-heuristica";
import { FlexibilidadEficienciaBad } from "./Components/flexibilidad-eficiencia-bad/flexibilidad-eficiencia-bad";
import { FlexibilidadEficienciaGood } from "./Components/flexibilidad-eficiencia-good/flexibilidad-eficiencia-good";

@Component({
  selector: 'app-flexibilidad-eficiencia',
  imports: [HeaderHeuristicaComponent, FlexibilidadEficienciaBad, FlexibilidadEficienciaGood],
  templateUrl: './flexibilidad-eficiencia.html',
  styleUrl: './flexibilidad-eficiencia.css',
})
export class FlexibilidadEficiencia {

}
