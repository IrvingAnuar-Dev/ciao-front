import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';
import { Teacher } from '../../pages/teachers/teachers.mockup';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {
  private readonly baseUrl: string = environment.apiUrl + '/api/teacher';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Teacher[]> {
    return this.http.get<Teacher[]>(`${ this.baseUrl }`);
  }

  create(teacher: Teacher): Observable<any> {
    return this.http.post(`${ this.baseUrl }`, teacher);
  }

  teacherUpdate(id, params): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, params);
  }
}
