import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Page1Component } from "./pages/page-1/page-1.component";
import { Page2Component as Page2Component } from "./pages/page-2/page-2.component";
import { Page3Component } from './pages/page-3/page-3.component';
import { HeaderComponent } from './pages/header/header.component';
import { Page4Component } from './pages/page-4/page-4.component';
import { Page5Component } from './pages/page-5/page-5.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Page1Component, Page2Component, Page3Component, HeaderComponent, Page4Component,Page5Component],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'ibot-public-website';
}
