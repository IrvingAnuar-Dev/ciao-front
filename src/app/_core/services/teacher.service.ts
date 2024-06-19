import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface Teacher {
  id: number;
  // Agrega otros campos según sea necesario
}

@Injectable({
  providedIn: 'root'
})
export class TeacherService {
  private readonly baseUrl: string = environment.apiUrl + '/teachers';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Teacher[]> {
    return this.http.get<Teacher[]>(`${this.baseUrl}`);
  }

  create(teacher: Teacher): Observable<string> {
    return this.http.post<string>(`${this.baseUrl}`, teacher);
  }
}
