import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface Payment {
  id: number;
  // Agrega otros campos según sea necesario
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private readonly baseUrl: string = environment.apiUrl + '/payments';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${this.baseUrl}`);
  }

  getById(id: number): Observable<Payment> {
    return this.http.get<Payment>(`${this.baseUrl}/${id}`);
  }

  create(data: Payment): Observable<Payment> {
    return this.http.post<Payment>(`${this.baseUrl}`, data);
  }

  update(id: number, data: Payment): Observable<Payment> {
    return this.http.put<Payment>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
