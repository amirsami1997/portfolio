import { Component } from '@angular/core';

interface ContactItem {
  label: string;
  value: string;
  icon: string;
  url: string;
  external?: boolean;
}

@Component({
  selector: 'app-home-contact',
  imports: [],
  templateUrl: './home-contact.html',
  styleUrl: './home-contact.scss',
})
export class HomeContact {
  protected readonly sectionInfo = {
    eyebrow: 'GET IN TOUCH',
    title: "Let's Build Something",
    highlightedTitle: 'Great Together',
    description:
      "Have a project in mind, a professional opportunity, or just want to say hello? Feel free to reach out. I'd be happy to connect.",
  };

  protected readonly contactHeading = {
    title: "Let's talk about your next project.",
    description:
      "I'm always interested in connecting with developers, teams, and people who have great ideas to bring to life.",
  };

  protected readonly contactItems: ContactItem[] = [
    {
      label: 'Email Me',
      value: 'amir.sami.fekri@gmail.com',
      icon: 'fa-envelope',
      url: 'mailto:amir.sami.fekri@gmail.com',
    },
    {
      label: 'LinkedIn',
      value: 'Connect with me professionally',
      icon: 'fa-linkedin-in',
      url: 'https://www.linkedin.com/in/amir-sami/',
      external: true,
    },
    {
      label: 'GitHub',
      value: 'Explore my projects and code',
      icon: 'fa-github',
      url: 'https://github.com/amirsami1997',
      external: true,
    },
  ];

  protected readonly directContact = {
    eyebrow: 'HAVE A PROJECT IN MIND?',
    title: "Let's start a conversation.",
    description:
      'Whether you have a project idea, a question, or simply want to connect, send me an email and tell me about it.',
    buttonText: 'Send Me an Email',
    email: 'amir.sami.fekri@gmail.com',
    icon: 'fa-paper-plane',
  };
}
