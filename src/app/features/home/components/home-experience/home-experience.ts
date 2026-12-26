import { Component } from '@angular/core';

interface ExperienceItem {
  position: string;
  company: string;
  employmentType?: string;
  period: string;
  location?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  current?: boolean;
}

@Component({
  selector: 'app-home-experience',
  imports: [],
  templateUrl: './home-experience.html',
  styleUrl: './home-experience.scss',
})
export class HomeExperience {
  protected readonly sectionInfo = {
    eyebrow: 'MY PROFESSIONAL JOURNEY',
    title: 'Work',
    highlightedTitle: 'Experience',
    description:
      'My professional journey as an Angular Front-End Developer, the experiences that shaped my skills, and the projects I have contributed to.',
  };

  protected readonly footerInfo = {
    title: 'Always Moving Forward',
    description:
      'Every experience is another step toward building better products and becoming a better developer.',
  };

  protected readonly experiences: ExperienceItem[] = [
    {
      position: 'Angular Front-End Developer',
      company: 'NexOra',
      period: 'Jan 2025 – Present',
      location: 'Remote',
      description:
        'Working as an Angular Front-End Developer, building modern web applications and contributing to responsive user interfaces and scalable frontend solutions.',
      responsibilities: [
        'Developing responsive web interfaces using Angular and TypeScript.',
        'Integrating REST APIs and managing application data.',
        'Building reusable components and maintaining frontend code.',
        'Collaborating on web projects and improving user experience.',
      ],
      technologies: [
        'Angular',
        'TypeScript',
        'JavaScript',
        'RxJS',
        'HTML5',
        'SCSS',
        'Bootstrap',
        'PrimeNG',
      ],
      current: true,
    },
    {
      position: 'Angular Front-End Developer',
      company: 'Smart Brand',
      period: 'May 2024 – Dec 2024',
      description:
        'Worked on frontend development, building web interfaces and applying modern frontend technologies to deliver responsive web experiences.',
      responsibilities: [
        'Developing frontend interfaces using Angular.',
        'Converting UI designs into responsive web pages.',
        'Working with TypeScript and reusable components.',
        'Integrating APIs and handling frontend application functionality.',
      ],
      technologies: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    },
    {
      position: 'Angular Front-End Intern',
      company: 'MSG Technology',
      period: 'Jan 2024 – Mar 2024',
      location: 'Remote',
      description:
        'Started my professional frontend development journey through practical training and hands-on experience with web development technologies.',
      responsibilities: [
        'Developing web page layouts using HTML, CSS, and JavaScript.',
        'Practicing Angular fundamentals and component-based development.',
        'Working with responsive design principles.',
        'Learning collaborative development workflows and Git.',
      ],
      technologies: ['Angular', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Git'],
    },
  ];
}
