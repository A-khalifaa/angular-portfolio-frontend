import { Footer } from './../../shared/footer/footer';
import { About } from '../about/about';
import { Services } from '../services/services';
import { Portfolio } from '../portfolio/portfolio';
import { Contact } from '../contact/contact';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, CommonModule,About, Services, Portfolio, Contact,Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  jobs: string[] = ['WEB DEVELOPER', 'UI/UX DEVELOPER', 'Full Stack DEVELOPER'];
  currentJob: string = '';
  jobIndex: number = 0;
  charIndex: number = 0;
  isDeleting: boolean = false;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {

    setTimeout(() => {
      this.type();
    }, 500);
  }

  type(): void {
    const currentFullText = this.jobs[this.jobIndex];

    if (this.isDeleting) {

      this.currentJob = currentFullText.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.currentJob = currentFullText.substring(0, this.charIndex + 1);
      this.charIndex++;
    }


    let typeSpeed = this.isDeleting ? 50 : 150;


    if (!this.isDeleting && this.currentJob === currentFullText) {
      typeSpeed = 2000;
      this.isDeleting = true;
    }

    else if (this.isDeleting && this.currentJob === '') {
      this.isDeleting = false;
      this.jobIndex = (this.jobIndex + 1) % this.jobs.length;
      typeSpeed = 500;
    }

    this.cdr.detectChanges();

    setTimeout(() => this.type(), typeSpeed);
  }
}
