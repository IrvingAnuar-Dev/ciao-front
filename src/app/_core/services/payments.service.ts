import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private readonly baseUrl: string = environment.apiUrl + '/api/payments';

  constructor(private http: HttpClient) { }

  getById(id: number): Observable<any> {
    return this.http.get<any>(`${ this.baseUrl }/${ id }`);
  }

  create(data: any): Observable<any> {
    return this.http.post<any>(`${ this.baseUrl }`, data);
  }

}
