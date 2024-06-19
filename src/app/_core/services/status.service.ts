import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface Status {
  id: number;
  // Agrega otros campos según sea necesario
}

@Injectable({
  providedIn: 'root'
})
export class StatusService {
  private readonly baseUrl: string = environment.apiUrl + '/statuses';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Status[]> {
    return this.http.get<Status[]>(`${this.baseUrl}`);
  }

  getById(id: number): Observable<Status> {
    return this.http.get<Status>(`${this.baseUrl}/${id}`);
  }

  create(data: Status): Observable<Status> {
    return this.http.post<Status>(`${this.baseUrl}`, data);
  }

  update(id: number, data: Status): Observable<Status> {
    return this.http.put<Status>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
