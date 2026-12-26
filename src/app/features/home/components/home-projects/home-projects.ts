import { Component } from '@angular/core';

interface Project {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  icon: string;
  previewType: 'dashboard' | 'store' | 'learning';
  demoUrl: string;
  githubUrl?: string;
}

@Component({
  selector: 'app-home-projects',
  imports: [],
  templateUrl: './home-projects.html',
  styleUrl: './home-projects.scss',
})
export class HomeProjects {
  protected readonly sectionInfo = {
    eyebrow: 'MY RECENT WORK',
    title: 'Featured',
    highlightedTitle: 'Projects',
    description:
      'A selection of projects I have worked on, building modern, responsive, and user-friendly web applications.',
  };

  protected readonly githubProfile = {
    label: 'View GitHub Profile',
    url: 'https://github.com/amirsami1997',
  };

  protected readonly projects: Project[] = [
    {
      title: 'Cert Eagles',
      category: 'Education Platform',
      description:
        'An educational platform providing learning materials, guides, and resources to help IT and cybersecurity professionals prepare for industry certifications.',
      technologies: ['Angular 21', 'SSR', 'TypeScript', 'RxJS', 'Bootstrap', 'GSAP'],
      icon: 'fa-graduation-cap',
      previewType: 'learning',
      demoUrl: 'https://certeagles.com/',
    },
    {
      title: 'NexOra Website',
      category: 'Corporate Website',
      description:
        'A corporate website for a creative technology agency offering UI/UX design, branding, and custom digital solutions.',
      technologies: ['Angular 19', 'TypeScript', 'RxJS', 'Bootstrap', 'PrimeNG', 'Leaflet', 'GSAP'],
      icon: 'fa-chart-pie',
      previewType: 'dashboard',
      demoUrl: 'https://nexoraeg.com/home',
    },
    {
      title: 'BDL Trade',
      category: 'E-Commerce Platform',
      description:
        'A product exchange platform connecting buyers and sellers locally and internationally, with a focus on the Egyptian and Turkish markets.',
      technologies: [
        'Angular 19',
        'SSR',
        'TypeScript',
        'RxJS',
        'Tailwind CSS',
        'PrimeNG',
        'Bootstrap',
      ],
      icon: 'fa-bag-shopping',
      previewType: 'store',
      demoUrl: 'https://eg.bdltrade.com/',
    },
    {
      title: 'MORA LISA',
      category: 'E-Commerce & Beauty',
      description:
        'A digital platform for a hair-care brand specializing in hair treatment and straightening products, with product collections, offers, educational content, and specialist services.',
      technologies: ['Angular', 'TypeScript', 'RxJS', 'REST APIs', 'Responsive UI'],
      icon: 'fa-spa',
      previewType: 'store',
      demoUrl: 'https://mora-lisa.nexoraeg.com/home',
    },
    {
      title: 'SantosStone',
      category: 'Corporate Website',
      description:
        'A website for a natural stone and marble brand, showcasing its products, services, and experience in the stone industry.',
      technologies: ['Angular', 'TypeScript', 'Responsive UI'],
      icon: 'fa-gem',
      previewType: 'store',
      demoUrl: 'https://santosstone.com',
    },
    {
      title: 'Sharjah Literature Festival',
      category: 'Event Website',
      description:
        'A digital presence for a literary and cultural festival organized by the Emirates Publishers Association and Sharjah Book Authority.',
      technologies: [],
      icon: 'fa-book-open',
      previewType: 'learning',
      demoUrl: 'https://www.sharjahliteraturefestival.ae/',
    },
    {
      title: 'Shiny Luxe',
      category: 'E-Commerce & Accessories',
      description:
        'An e-commerce website specializing in accessories, providing customers with an online shopping experience to explore and purchase different accessories.',
      technologies: ['Angular', 'TypeScript', 'Responsive UI'],
      icon: 'fa-gem',
      previewType: 'store',
      demoUrl: 'https://shiny-luxe.com/home',
    },
    
    {
      title: 'ZUXE Tech',
      category: 'Education Platform',
      description: 'A technology education platform providing courses and resources for learners.',
      technologies: [],
      icon: 'fa-code',
      previewType: 'learning',
      demoUrl: 'https://zuxetech.com/',
    },
  ];

  protected readonly footerText =
    'Every project is an opportunity to learn, improve, and build something meaningful.';

  protected readonly previewBars = [45, 70, 52, 88, 62, 95, 72, 82];
}
