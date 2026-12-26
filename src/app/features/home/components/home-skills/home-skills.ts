import { Component } from '@angular/core';

interface SkillItem {
  name: string;
  iconClass: string;
}

interface SkillCategory {
  title: string;
  description: string;
  iconClass: string;
  skills: SkillItem[];
}

@Component({
  selector: 'app-home-skills',
  imports: [],
  templateUrl: './home-skills.html',
  styleUrl: './home-skills.scss',
})
export class HomeSkills {
  protected readonly sectionInfo = {
    eyebrow: 'MY TOOLKIT',
    title: 'Skills &',
    highlightedTitle: 'Technologies',
    subtitle: 'The tools and technologies I use to build modern web applications.',
  };

  protected readonly skillCategories: SkillCategory[] = [
    {
      title: 'Frontend Development',
      description: 'Building modern user interfaces',
      iconClass: 'fa-solid fa-code',
      skills: [
        {
          name: 'Angular',
          iconClass: 'fa-brands fa-angular skills__icon skills__icon--angular',
        },
        {
          name: 'TypeScript',
          iconClass: 'fa-solid fa-code skills__icon skills__icon--typescript',
        },
        {
          name: 'JavaScript ES6+',
          iconClass: 'fa-brands fa-js skills__icon skills__icon--javascript',
        },
        {
          name: 'HTML5',
          iconClass: 'fa-brands fa-html5 skills__icon skills__icon--html',
        },
        {
          name: 'CSS3 / SCSS',
          iconClass: 'fa-brands fa-css3-alt skills__icon skills__icon--css',
        },
        {
          name: 'Responsive Design',
          iconClass: 'fa-solid fa-wand-magic-sparkles skills__icon',
        },
      ],
    },
    {
      title: 'Angular Ecosystem',
      description: 'Modern Angular development',
      iconClass: 'fa-solid fa-layer-group',
      skills: [
        {
          name: 'Angular Signals',
          iconClass: 'fa-solid fa-bolt skills__icon',
        },
        {
          name: 'RxJS',
          iconClass: 'fa-solid fa-diagram-project skills__icon',
        },
        {
          name: 'Standalone Components',
          iconClass: 'fa-solid fa-puzzle-piece skills__icon',
        },
        {
          name: 'Server-Side Rendering',
          iconClass: 'fa-solid fa-gauge-high skills__icon',
        },
        {
          name: 'Angular Router & Guards',
          iconClass: 'fa-solid fa-route skills__icon',
        },
        {
          name: 'Reactive Forms',
          iconClass: 'fa-solid fa-arrows-rotate skills__icon',
        },
        {
          name: 'Dependency Injection',
          iconClass: 'fa-solid fa-sitemap skills__icon',
        },
        {
          name: 'HttpClient & Lazy Loading',
          iconClass: 'fa-solid fa-cloud-arrow-down skills__icon',
        },
      ],
    },
    {
      title: 'UI & Styling',
      description: 'Creating polished experiences',
      iconClass: 'fa-solid fa-palette',
      skills: [
        {
          name: 'Bootstrap',
          iconClass: 'fa-brands fa-bootstrap skills__icon skills__icon--bootstrap',
        },
        {
          name: 'Tailwind CSS',
          iconClass: 'fa-solid fa-wind skills__icon',
        },
        {
          name: 'PrimeNG',
          iconClass: 'fa-solid fa-table-cells-large skills__icon',
        },
        {
          name: 'Sass / SCSS',
          iconClass: 'fa-brands fa-sass skills__icon',
        },
      ],
    },
    {
      title: 'Tools & Integration',
      description: 'Connecting and managing applications',
      iconClass: 'fa-solid fa-screwdriver-wrench',
      skills: [
        {
          name: 'REST APIs',
          iconClass: 'fa-solid fa-plug skills__icon',
        },
        {
          name: 'Git',
          iconClass: 'fa-brands fa-git-alt skills__icon',
        },
        {
          name: 'GitHub',
          iconClass: 'fa-brands fa-github skills__icon',
        },
        {
          name: 'Postman',
          iconClass: 'fa-solid fa-paper-plane skills__icon',
        },
        {
          name: 'Figma',
          iconClass: 'fa-brands fa-figma skills__icon',
        },
        {
          name: 'VS Code',
          iconClass: 'fa-solid fa-code skills__icon',
        },
        {
          name: 'ngx-translate',
          iconClass: 'fa-solid fa-language skills__icon',
        },
        {
          name: 'Performance Optimization',
          iconClass: 'fa-solid fa-gauge-high skills__icon',
        },
      ],
    },
  ];

  protected readonly footerText = 'Always learning, always improving, always building.';
}
