import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface AuthLoginRequest {
  userName: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  // Otros campos de respuesta según sea necesario
}

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private readonly baseUrl: string = environment.apiUrl + '/auth';

  constructor(private http: HttpClient) { }

  login(userRequest: AuthLoginRequest): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/log-in`, userRequest);
  }
}
