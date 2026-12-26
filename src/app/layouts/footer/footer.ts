import { Component } from '@angular/core';

interface FooterLink {
  label: string;
  href: string;
}

interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly currentYear = new Date().getFullYear();

  protected readonly profile = {
    name: 'Amir Sami',
    brand: 'Amir',
    extension: '.dev',
    description:
      'Building modern, responsive, and scalable web applications using Angular, TypeScript, and modern frontend technologies.',
  };

  protected readonly navigationLinks: FooterLink[] = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  protected readonly socialLinks: SocialLink[] = [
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

  protected readonly availability = {
    text: 'Open to opportunities',
    title: 'Have a project in mind?',
    description: "Let's discuss your ideas and build something meaningful together.",
    buttonText: "Let's Talk",
  };
}
