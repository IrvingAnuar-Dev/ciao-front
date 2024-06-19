import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface TypePayment {
  id: number;
  // Agrega otros campos según sea necesario
}

@Injectable({
  providedIn: 'root'
})
export class TypePaymentService {
  private readonly baseUrl: string = environment.apiUrl + '/typepayments';

  constructor(private http: HttpClient) { }

  getAll(): Observable<TypePayment[]> {
    return this.http.get<TypePayment[]>(`${this.baseUrl}`);
  }
}
