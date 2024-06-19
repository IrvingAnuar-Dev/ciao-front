import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface StudentQualify {
  id: number;
  // Agrega otros campos según sea necesario
}

@Injectable({
  providedIn: 'root'
})
export class StudentQualifyService {
  private readonly baseUrl: string = environment.apiUrl + '/studentqualifys';

  constructor(private http: HttpClient) { }

  getAll(): Observable<StudentQualify[]> {
    return this.http.get<StudentQualify[]>(`${this.baseUrl}`);
  }

  getById(id: number): Observable<StudentQualify> {
    return this.http.get<StudentQualify>(`${this.baseUrl}/${id}`);
  }

  create(data: StudentQualify): Observable<StudentQualify> {
    return this.http.post<StudentQualify>(`${this.baseUrl}`, data);
  }

  update(id: number, data: StudentQualify): Observable<StudentQualify> {
    return this.http.put<StudentQualify>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
