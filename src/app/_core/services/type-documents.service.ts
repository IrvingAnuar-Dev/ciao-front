import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface TypeDocument {
  id: number;
  // Agrega otros campos según sea necesario
}

@Injectable({
  providedIn: 'root'
})
export class TypeDocumentService {
  private readonly baseUrl: string = environment.apiUrl + '/typedocuments';

  constructor(private http: HttpClient) { }

  getAll(): Observable<TypeDocument[]> {
    return this.http.get<TypeDocument[]>(`${this.baseUrl}`);
  }
}
