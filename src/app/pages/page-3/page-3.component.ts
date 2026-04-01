import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

interface Solution {
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-page-3',
  standalone: true,
  imports: [CommonModule ],
  templateUrl: './page-3.component.html',
  styleUrl: './page-3.component.scss'
})
export class Page3Component {


  solutions: Solution[] = [
    {
      title: 'Finance & Accounting',
      description: 'Automate invoice processing, reconciliations, reporting, and compliance workflows.',
      image: 'assets/images/page3_1.jpg'
    },
    {
      title: 'Healthcare',
      description: 'Reduce administrative burden and allow healthcare professionals to focus on patient care.',
      image: 'assets/images/page3_2.jpg'
    },
    {
      title: 'HR & Payroll',
      description: 'Streamline onboarding, payroll processing, and employee data updates.',
      image: 'assets/images/page3_3.jpg'
    },
    {
      title: 'IT Operations',
      description: 'Automate ticket resolution, user provisioning, monitoring, and access management.',
      image: 'assets/images/page3_4.jpg'
    },
    {
      title: 'Insurance',
      description: 'Streamline policy management and claims processing with automation.',
      image: 'assets/images/page3_5.jpg'
    }
  ];
}
