import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environment';

export interface User {
  id: number;
  name: string;
  email: string;
  // Agrega otros campos según sea necesario
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly baseUrl: string = environment.apiUrl + '/users';

  constructor(private http: HttpClient) { }

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}`);
  }

  createUser(user: User): Observable<string> {
    return this.http.post<string>(`${this.baseUrl}`, user);
  }
}
