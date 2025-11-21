import { Component } from '@angular/core';
import { HeaderHeuristicaComponent } from "../header-heuristica/header-heuristica";
import { ReconocimientoRecordarBad } from "./Components/reconocimiento-recordar-bad/reconocimiento-recordar-bad";
import { ReconocimientoRecordarGood } from "./Components/reconocimiento-recordar-good/reconocimiento-recordar-good";

@Component({
  selector: 'app-reconocimiento-recordar',
  imports: [HeaderHeuristicaComponent, ReconocimientoRecordarBad, ReconocimientoRecordarGood],
  templateUrl: './reconocimiento-recordar.html',
  styleUrl: './reconocimiento-recordar.css',
})
export class ReconocimientoRecordar {

}
