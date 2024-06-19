import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface CourseModule {
  id: number;
  name: string;
  description: string;
  // Agrega otros campos según sea necesario
}

@Injectable({
  providedIn: 'root'
})
export class CourseModuleService {
  private readonly baseUrl: string = environment.apiUrl + '/coursemodule';

  constructor(private http: HttpClient) { }

  getAll(): Observable<CourseModule[]> {
    return this.http.get<CourseModule[]>(`${this.baseUrl}`);
  }

  getById(id: number): Observable<CourseModule> {
    return this.http.get<CourseModule>(`${this.baseUrl}/${id}`);
  }

  create(data: CourseModule): Observable<CourseModule> {
    return this.http.post<CourseModule>(`${this.baseUrl}`, data);
  }

  update(id: number, data: CourseModule): Observable<CourseModule> {
    return this.http.put<CourseModule>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
