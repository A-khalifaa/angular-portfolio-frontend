import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  imports: [CommonModule, FormsModule]
})
export class Dashboard implements OnInit {
  projects: any[] = [];
  isEditMode: boolean = false;
  currentProjectId: string | null = null;


  projectObj: any = {
    title: '',
    category: '',
    image: '',
    description: ''
  };

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.apiService.getProjects().subscribe({
      next: (data) => {
        this.projects = data;
        this.cdr.detectChanges();
      }
    });
  }


  saveProject(form: any) {
    if (this.isEditMode && this.currentProjectId) {

      this.apiService.updateProject(this.currentProjectId, this.projectObj).subscribe({
        next: () => {
          alert('Project Updated!');
          this.resetDashboard(form);
        },
        error: (err) => alert('Update failed!')
      });
    } else {

      this.apiService.addProject(this.projectObj).subscribe({
        next: (res) => {
          alert('Project Saved!');
          this.projects.push(res);
          this.resetDashboard(form);
        },
        error: (err) => alert('Save failed!')
      });
    }
  }


  onEdit(project: any) {
    this.isEditMode = true;
    this.currentProjectId = project._id;

    this.projectObj = { ...project };
    this.cdr.detectChanges();
  }

  onDelete(id: string) {
    if (confirm('Are you sure?')) {
      this.apiService.deleteProject(id).subscribe({
        next: () => {
          this.projects = this.projects.filter(p => p._id !== id);
          this.cdr.detectChanges();
        }
      });
    }
  }

  resetDashboard(form: any) {
    this.isEditMode = false;
    this.currentProjectId = null;
    this.projectObj = { title: '', category: '', image: '', description: '' };
    form.resetForm();
    this.loadProjects();
    this.cdr.detectChanges();
  }
}
