import { Component } from '@angular/core';
import { MundoRealBad } from "./Components/mundo-real-bad/mundo-real-bad";
import { MundoRealGood } from "./Components/mundo-real-good/mundo-real-good";
import { HeaderHeuristicaComponent } from "../header-heuristica/header-heuristica";

@Component({
  selector: 'app-mundo-real',
  imports: [MundoRealBad, MundoRealGood, HeaderHeuristicaComponent],
  templateUrl: './mundo-real.html',
  styleUrl: './mundo-real.css',
})
export class MundoReal {

}
