import { Component } from '@angular/core';

interface EducationItem {
  degree: string;
  institution: string;
  description: string;
  icon: string;
}

interface CertificationItem {
  name: string;
  provider: string;
  description: string;
  icon: string;
  category: string;
  status: string;
}

@Component({
  selector: 'app-home-education',
  imports: [],
  templateUrl: './home-education.html',
  styleUrl: './home-education.scss',
})
export class HomeEducation {
  protected readonly sectionInfo = {
    eyebrow: 'MY BACKGROUND',
    title: 'Education',
    highlightedTitle: '& Courses',
    description:
      'My academic background and professional training, reflecting my commitment to continuous learning and technical development.',
  };

  protected readonly education: EducationItem[] = [
    {
      degree: "Bachelor's Degree in Management Information Systems",
      institution: 'Cairo Higher Institute',
      description:
        'Graduated in 2019 with a Very Good grade, studying the connection between information technology, business, and management systems.',
      icon: 'fa-graduation-cap',
    },
    {
      degree: 'Postgraduate Diploma in Computer Science',
      institution: 'Cairo University',
      description:
        'Completed in 2023 with a Very Good grade, strengthening my computer science knowledge and technical foundation.',
      icon: 'fa-laptop-code',
    },
  ];

  protected readonly certifications: CertificationItem[] = [
    {
      name: 'Complete Angular Front-End Development',
      provider: 'Udemy',
      description:
        'Professional training focused on Angular front-end development and building web applications.',
      icon: 'fa-code',
      category: 'Frontend Development',
      status: 'Completed Course',
    },
    {
      name: 'Front-End Development',
      provider: 'Route Academy',
      description:
        'Front-end development training covering the essential skills and technologies used to build modern websites.',
      icon: 'fa-desktop',
      category: 'Web Development',
      status: 'Completed Course',
    },
  ];
}
