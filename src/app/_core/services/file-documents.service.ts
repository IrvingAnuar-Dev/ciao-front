import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface FileDocument {
  id: number;
  name: string;
  fileType: string;
  // Agrega otros campos según sea necesario
}

@Injectable({
  providedIn: 'root'
})
export class FileDocumentService {
  private readonly baseUrl: string = environment.apiUrl + '/filedocuments';

  constructor(private http: HttpClient) { }

  getAll(): Observable<FileDocument[]> {
    return this.http.get<FileDocument[]>(`${this.baseUrl}`);
  }

  getById(id: number): Observable<FileDocument> {
    return this.http.get<FileDocument>(`${this.baseUrl}/${id}`);
  }

  create(data: FileDocument): Observable<FileDocument> {
    return this.http.post<FileDocument>(`${this.baseUrl}`, data);
  }

  update(id: number, data: FileDocument): Observable<FileDocument> {
    return this.http.put<FileDocument>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
