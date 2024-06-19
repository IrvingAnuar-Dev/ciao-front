import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface Inscribed {
  id: number;
  name: string;
  // Agrega otros campos según sea necesario
}


@Injectable({
  providedIn: 'root'
})
export class InscribedService {
  private readonly baseUrl: string = environment.apiUrl + '/inscribeds';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Inscribed[]> {
    return this.http.get<Inscribed[]>(`${this.baseUrl}`);
  }

  getById(id: number): Observable<Inscribed> {
    return this.http.get<Inscribed>(`${this.baseUrl}/${id}`);
  }

  create(data: Inscribed): Observable<Inscribed> {
    return this.http.post<Inscribed>(`${this.baseUrl}`, data);
  }

  update(id: number, data: Inscribed): Observable<Inscribed> {
    return this.http.put<Inscribed>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
