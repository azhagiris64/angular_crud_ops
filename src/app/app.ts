import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Operations } from './components/operations/operations';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Operations],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular_crud_ops');
}
