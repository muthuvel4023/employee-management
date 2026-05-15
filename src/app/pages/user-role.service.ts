import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserRoleService {
  private baseUrl = 'http://49.50.112.46:3002/userrole';

  constructor(private http: HttpClient) {}

  // Fetch user roles list
  getUserRoles(): Observable<any> {
    return this.http.get(`${this.baseUrl}/list`);
  }

  // Save a new user role
  saveUserRole(userData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/userrolesave`, userData);
  }

  // Update an existing user role
  updateUserRole(userData: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/userroleupdate`, userData);
  }

  // Delete a user role by ID
  deleteUserRole(userRoleId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/userroledelete/${userRoleId}`);
  }
}
