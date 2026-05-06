import { Component } from '@angular/core';
import { ItemsPageComponent } from './features/items/items-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ItemsPageComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {}