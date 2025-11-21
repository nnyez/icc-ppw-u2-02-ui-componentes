import { Component } from '@angular/core';
import { HeaderHeuristicaComponent } from "../header-heuristica/header-heuristica";
import { ErroresRecuperacionBad } from "./Components/errores-recuperacion-bad/errores-recuperacion-bad";
import { ErroresRecuperacionGood } from "./Components/errores-recuperacion-good/errores-recuperacion-good";

@Component({
  selector: 'app-errores-recuperacion',
  imports: [HeaderHeuristicaComponent, ErroresRecuperacionBad, ErroresRecuperacionGood],
  templateUrl: './errores-recuperacion.html',
  styleUrl: './errores-recuperacion.css',
})
export class ErroresRecuperacion {

}
