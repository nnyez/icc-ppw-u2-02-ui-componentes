import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderHeuristicaComponent } from "./features/heuristicas/header-heuristica/header-heuristica";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('02-ui-componentes');
}
