import { Component } from '@angular/core';

interface AboutHighlight {
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-home-about-me',
  imports: [],
  templateUrl: './home-about-me.html',
  styleUrl: './home-about-me.scss',
})
export class HomeAboutMe {
  protected readonly sectionInfo = {
    eyebrow: 'GET TO KNOW ME',
    title: 'About',
    highlightedTitle: 'Me',
    subtitle: 'A little about who I am and what I do.',
  };

  protected readonly aboutContent = {
    heading: 'Turning ideas into',
    highlightedHeading: 'digital experiences.',

    paragraphs: [
      "I'm Amir Sami, an Angular Front-End Developer with 2+ years of experience building modern, responsive, and scalable web applications.",

      'I enjoy transforming complex requirements into clean, maintainable code and intuitive user interfaces. I have experience working with Angular, TypeScript, RxJS, REST APIs, and modern frontend technologies.',

      'Throughout my professional experience, I have contributed to different projects, including e-commerce platforms, corporate websites, educational platforms, and content management systems. I continuously work on improving my skills and building better digital experiences.',
    ],

    action: {
      label: "Let's Work Together",
      href: '#contact',
      icon: 'fa-solid fa-arrow-up-right-from-square',
    },
  };

  protected readonly highlights: AboutHighlight[] = [
    {
      title: 'Clean Code',
      description: 'Writing readable, maintainable, and reusable code.',
      icon: 'fa-solid fa-code',
    },
    {
      title: 'Modern Angular',
      description: 'Building component-driven applications with modern Angular APIs.',
      icon: 'fa-solid fa-layer-group',
    },
    {
      title: 'Responsive UI',
      description: 'Creating consistent experiences across different screen sizes.',
      icon: 'fa-solid fa-mobile-screen-button',
    },
    {
      title: 'Continuous Learning',
      description: 'Exploring new technologies and improving with every project.',
      icon: 'fa-solid fa-lightbulb',
    },
  ];

  protected readonly bottomNote = 'Focused on quality. Driven by curiosity. Built with passion.';
}
