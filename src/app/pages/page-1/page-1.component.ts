import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-page-1',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage ],
  templateUrl: './page-1.component.html',
  styleUrl: './page-1.component.scss'
})
export class Page1Component {


  tiles = [
  { hasImage: true , src: 'assets/images/2.jpg', text: 'Tile 1', class:'opacity-75' },
  { hasImage: true , src: 'assets/images/AI.jpg', text: '', class:'', class2:'' },
  { hasImage: true , src: 'assets/images/5.jpg', text: 'Tile 1', class:'opacity-75' },
  { hasImage: false , src: '', text: 'User-friendly development', class:'bg-[#EAEBED]', class2:'text-[#2E3642]' },
  { hasImage: false , src: '', text: 'User Experience', class:'bg-[#004F70]', class2:'text-[#DBF2FA]' },
  { hasImage: true , src: 'assets/images/one.jpg', text: 'Tile 1', class:'' },
  { hasImage: false , src: '', text: 'Flexibiliaty & Scalability', class:'bg-[#004F70]', class2:'text-[#DBF2FA]' },
  { hasImage: true , src: 'assets/images/4.jpg', text: 'Tile 1', class:'' },
  { hasImage: true , src: 'assets/images/3.jpg', text: 'Tile 1', class:'opacity-75' },
  { hasImage: false , src: '', text: 'End-to-End Encryption', class:'bg-[#EAEBED]', class2:'text-[#2E3642]' },
  { hasImage: true , src: 'assets/images/People.jpg', text: 'Tile 1', class:'' },
  { hasImage: false , src: '', text: 'Security and Compliance', class:'bg-[#EAEBED', class2:'text-[#2E3642]' }
];
}
