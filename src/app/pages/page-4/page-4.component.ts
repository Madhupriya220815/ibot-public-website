import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import SwiperCore from 'swiper';
// Swiper Angular
// import { SwiperModule } from 'swiper/angular';
SwiperCore.use([]);

interface Card {
  heading: string
  content: string
  icon: string
}

@Component({
  selector: 'app-page-4',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-4.component.html',
  styleUrl: './page-4.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Page4Component {

  tiles :Card[] = [
    {
      heading: 'Intelligent Automation',
      content: 'Go beyond basic task automation. Our bots understand data, trigger decisions, and integrate seamlessly across systems.',
      icon: 'assets/svgs/svg1.svg'
    },
    {
      heading: 'Rapid Deployment',
      content: 'Deploy bots in weeks, not months. Our AI Powered designer enables business users and developers to collaborate effortlessly',
      icon: 'assets/svgs/svg2.svg'
    },
    {
      heading: 'Enterprise-Grade Security',
      content: 'Role-based access, encryption, audit logs, and compliance-ready architecture built for global enterprises',
      icon: 'assets/svgs/svg3.svg'
    },
    {
      heading: 'Real time Analytics',
      content: 'Gain complete visibility into bot performance, ROI, and operational insights through powerful dashboards',
      icon: 'assets/svgs/svg4.svg'
    },
    {
      heading: 'Cost Economical',
      content: 'Save up to 80% on automation — no extra developer or orchestrator fees and run multiple bots on a single BOT Runner license',
      icon: 'assets/svgs/svg5.svg'
    },
    {
      heading: 'Increase Efficiency ',
      content: 'Automate repetitive tasks and free your team to focus on high-value work',
      icon: 'assets/svgs/svg6.svg'
    }
  ]

}
