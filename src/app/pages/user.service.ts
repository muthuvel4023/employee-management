import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly baseUrl = 'http://49.50.112.46:3002/user';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<any> {
    return this.http.get(`${this.baseUrl}/list`);
  }

  saveUser(userData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/usersave`, userData);
  }

  deleteUser(userId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/userdelete/${userId}`);
  }

  deleteMultipleUsers(userIds: number[]): Observable<any> {
    return this.http.put(`${this.baseUrl}/multipleuserdelete`, { userIds });
  }
}
