import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface Document {
  id: number;
  name: string;
  type: string;
  // Agrega otros campos según sea necesario
}

@Injectable({
  providedIn: 'root'
})
export class DocumentService {
  private readonly baseUrl: string = environment.apiUrl + '/api/documents';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Document[]> {
    return this.http.get<Document[]>(`${this.baseUrl}`);
  }

  getById(id: number): Observable<Document> {
    return this.http.get<Document>(`${this.baseUrl}/${id}`);
  }

  create(data: Document): Observable<Document> {
    return this.http.post<Document>(`${this.baseUrl}`, data);
  }

  update(id: number, data: Document): Observable<Document> {
    return this.http.put<Document>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
