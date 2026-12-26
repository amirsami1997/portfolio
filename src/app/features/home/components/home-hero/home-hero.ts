import { Component } from '@angular/core';

interface HeroSocialLink {
  label: string;
  href: string;
  icon: string;
}

interface HeroBadge {
  label: string;
  icon: string;
  position: 'top' | 'bottom';
}

interface HeroAction {
  label: string;
  href: string;
  icon: string;
}

@Component({
  selector: 'app-home-hero',
  imports: [],
  templateUrl: './home-hero.html',
  styleUrl: './home-hero.scss',
})
export class HomeHero {
  protected readonly profile = {
    firstName: 'Amir',
    lastName: 'Sami',
    fullName: 'Amir Sami',
    role: 'Angular Front-End Developer',
    experience: '2+ Years of Experience',
    description:
      'I am an Angular Front-End Developer with 2+ years of experience building modern, responsive, and scalable web applications. I specialize in creating reusable components, integrating REST APIs, and delivering clean, maintainable, and user-friendly interfaces.',
  };

  protected readonly actions: {
    primary: HeroAction;
    secondary: HeroAction;
  } = {
    primary: {
      label: 'View My Work',
      href: '#projects',
      icon: 'fa-solid fa-arrow-right',
    },
    secondary: {
      label: "Let's Talk",
      href: '#contact',
      icon: 'fa-regular fa-paper-plane',
    },
  };

  protected readonly socialLinks: HeroSocialLink[] = [
    {
      label: 'GitHub',
      href: 'https://github.com/amirsami1997',
      icon: 'fa-github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/amir-sami/',
      icon: 'fa-linkedin-in',
    },
  ];

  protected readonly codeSkills: string[] = [
    'Angular',
    'TypeScript',
    'JavaScript',
    'RxJS & Signals',
    'REST APIs',
    'Angular SSR',
  ];

  protected readonly passion = 'Building scalable web applications';

  protected readonly badges: HeroBadge[] = [
    {
      label: 'Angular',
      icon: 'fa-brands fa-angular',
      position: 'top',
    },
    {
      label: 'Server-Side Rendering',
      icon: 'fa-solid fa-bolt',
      position: 'bottom',
    },
  ];

  protected readonly codeFooter = {
    status: 'Ready to build',
    language: 'TypeScript',
  };
}
