import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface Sex {
  id: number;
  // Agrega otros campos según sea necesario
}

@Injectable({
  providedIn: 'root'
})
export class SexService {
  private readonly baseUrl: string = environment.apiUrl + '/sexs';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Sex[]> {
    return this.http.get<Sex[]>(`${this.baseUrl}`);
  }

  getById(id: number): Observable<Sex> {
    return this.http.get<Sex>(`${this.baseUrl}/${id}`);
  }

  create(data: Sex): Observable<Sex> {
    return this.http.post<Sex>(`${this.baseUrl}`, data);
  }

  update(id: number, data: Sex): Observable<Sex> {
    return this.http.put<Sex>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
