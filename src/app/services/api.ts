import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:3000/api/projects';

  constructor(private http: HttpClient) {}


  getProjects() {
    return this.http.get<any[]>(this.baseUrl);
  }


  addProject(project: any) {
    return this.http.post(this.baseUrl, project);
  }


  deleteProject(id: string) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  updateProject(id: string, project: any) {
    return this.http.put(`${this.baseUrl}/${id}`, project);
  }
}
