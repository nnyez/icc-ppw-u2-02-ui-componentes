import { Component } from '@angular/core';
import { HeaderHeuristicaComponent } from "../header-heuristica/header-heuristica";
import { ControlLibertadBad } from "./Components/control-libertad-bad/control-libertad-bad";
import { ControlLibertadGood } from "./Components/control-libertad-good/control-libertad-good";
import { ControlLibertadBad02 } from "./Components/control-libertad-bad02/control-libertad-bad02";
import { ControlLibertadGood02 } from "./Components/control-libertad-good02/control-libertad-good02";

@Component({
  selector: 'app-control-libertad',
  imports: [HeaderHeuristicaComponent, ControlLibertadBad, ControlLibertadGood, ControlLibertadBad02, ControlLibertadGood02],
  templateUrl: './control-libertad.html',
  styleUrl: './control-libertad.css',
})
export class ControlLibertad {

}
