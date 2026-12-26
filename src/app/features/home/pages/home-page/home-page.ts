import { Component } from '@angular/core';
import { HomeHero } from '../../components/home-hero/home-hero';
import { HomeAboutMe } from '../../components/home-about-me/home-about-me';
import { HomeSkills } from '../../components/home-skills/home-skills';
import { HomeProjects } from '../../components/home-projects/home-projects';
import { HomeExperience } from '../../components/home-experience/home-experience';
import { HomeContact } from '../../components/home-contact/home-contact';
import { HomeEducation } from '../../components/home-education/home-education';

@Component({
  imports: [
    HomeHero,
    HomeAboutMe,
    HomeSkills,
    HomeProjects,
    HomeExperience,
    HomeEducation,
    HomeContact,
  ],
  selector: 'app-home-page',
  styleUrl: './home-page.scss',
  templateUrl: './home-page.html',
})
export class HomePage {}
