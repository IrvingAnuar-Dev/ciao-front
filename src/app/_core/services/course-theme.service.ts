import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface CourseModuleTheme {
  id: number;
  name: string;
  description: string;
  // Agrega otros campos según sea necesario
}

@Injectable({
  providedIn: 'root'
})
export class CourseThemeService {
  private readonly baseUrl: string = environment.apiUrl + '/coursemoduletheme';

  constructor(private http: HttpClient) { }

  getAll(): Observable<CourseModuleTheme[]> {
    return this.http.get<CourseModuleTheme[]>(`${this.baseUrl}`);
  }

  getById(id: number): Observable<CourseModuleTheme> {
    return this.http.get<CourseModuleTheme>(`${this.baseUrl}/${id}`);
  }

  create(data: CourseModuleTheme): Observable<CourseModuleTheme> {
    return this.http.post<CourseModuleTheme>(`${this.baseUrl}`, data);
  }

  update(id: number, data: CourseModuleTheme): Observable<CourseModuleTheme> {
    return this.http.put<CourseModuleTheme>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
