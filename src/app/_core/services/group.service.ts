import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface Group {
  id: number;
  name: string;
  description?: string;
  // Agrega otros campos según sea necesario
}


@Injectable({
  providedIn: 'root'
})
export class GroupService {
  private readonly baseUrl: string = environment.apiUrl + '/groups';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Group[]> {
    return this.http.get<Group[]>(`${this.baseUrl}`);
  }

  getById(id: number): Observable<Group> {
    return this.http.get<Group>(`${this.baseUrl}/${id}`);
  }

  create(data: Group): Observable<Group> {
    return this.http.post<Group>(`${this.baseUrl}`, data);
  }

  update(id: number, data: Group): Observable<Group> {
    return this.http.put<Group>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
