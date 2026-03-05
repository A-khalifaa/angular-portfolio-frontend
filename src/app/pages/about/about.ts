import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About implements OnInit {
  projectsCount: number = 0;
  animatedCount: number = 0;

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadAndAnimateCount();
  }

  loadAndAnimateCount() {
    this.apiService.getProjects().subscribe({
      next: (data) => {

        this.projectsCount = data.length;


        if (this.projectsCount > 0) {
          this.startCounterAnimation();
        }
      },
      error: (err) => {
        console.error('  error :', err);
      }
    });
  }

  startCounterAnimation() {

    const totalDuration = 1500;

    const stepTime = Math.max(totalDuration / this.projectsCount, 30);

    const interval = setInterval(() => {
      if (this.animatedCount < this.projectsCount) {
        this.animatedCount++;
        this.cdr.detectChanges();
      } else {
        clearInterval(interval);
      }
    }, stepTime);
  }
}
