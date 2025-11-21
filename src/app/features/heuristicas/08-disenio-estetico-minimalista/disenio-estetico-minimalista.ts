import { Component } from '@angular/core';
import { HeaderHeuristicaComponent } from "../header-heuristica/header-heuristica";
import { DisenioEsteticoMinamilistaBad } from "./Components/disenio-estetico-minamilista-bad/disenio-estetico-minamilista-bad";
import { DisenioEsteticoMinamilistaGood } from "./Components/disenio-estetico-minamilista-good/disenio-estetico-minamilista-good";

@Component({
  selector: 'app-disenio-estetico-minimalista',
  imports: [HeaderHeuristicaComponent, DisenioEsteticoMinamilistaBad, DisenioEsteticoMinamilistaGood],
  templateUrl: './disenio-estetico-minimalista.html',
  styleUrl: './disenio-estetico-minimalista.css',
})
export class DisenioEsteticoMinimalista {

}
