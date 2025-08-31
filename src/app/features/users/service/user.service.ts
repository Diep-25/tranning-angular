import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../../../shared/models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private urlApi = 'https://65a4de3252f07a8b4a3dd416.mockapi.io/api/users'
  constructor(private http: HttpClient) { }

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.urlApi)
  }
}
