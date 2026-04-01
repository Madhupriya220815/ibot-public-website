import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-page-2',
  standalone: true,
  imports: [CommonModule ],
  templateUrl: './page-2.component.html',
  styleUrl: './page-2.component.scss'
})
export class Page2Component {


  tiles = [
  { icon: 'arrow_selector_tool', text: 'Drag-and-drop easy to use bot builder', class:'' },
  { icon: 'webhook', text: 'Seamless ERP, CRM & legacy integration', class:'' },
  { icon: 'lock_open', text: 'Enterprise-grade security & governance', class:'' },
  { icon: 'settings', text: 'Agentic AI powered automation', class:'' },
  { icon: 'cloud_upload', text: 'Cloud & on-prem & Hybrid deployments', class:'' },
  { icon: 'spoke', text: 'Centralized Control', class:'' }

];
}
