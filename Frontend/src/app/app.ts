import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ViewEmployee } from './employee/view-employee/view-employee';

@Component({
  selector: 'app-root',
  imports: [ViewEmployee],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Frontend');
}
