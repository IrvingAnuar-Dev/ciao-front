import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface Module {
  id: number;
  name: string;
  // Agrega otros campos según sea necesario
}


@Injectable({
  providedIn: 'root'
})
export class ModuleService {
  private readonly baseUrl: string = environment.apiUrl + '/module';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Module[]> {
    return this.http.get<Module[]>(`${this.baseUrl}`);
  }

  getById(id: number): Observable<Module> {
    return this.http.get<Module>(`${this.baseUrl}/${id}`);
  }

  create(data: Module): Observable<Module> {
    return this.http.post<Module>(`${this.baseUrl}`, data);
  }

  update(id: number, data: Module): Observable<Module> {
    return this.http.put<Module>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
