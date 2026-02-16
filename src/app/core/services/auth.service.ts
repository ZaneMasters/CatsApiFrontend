import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { AUTH_CONFIG } from '../config/auth.config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userKey = 'currentUser';

  constructor(private http: HttpClient, private router: Router) { }

  login(username: string, password: string): Observable<any> {
    const params = new HttpParams()
      .set('username', username)
      .set('password', password);

    // Using GET as per requirement
    return this.http.get<any>(`${AUTH_CONFIG.baseUrl}${AUTH_CONFIG.endpoints.login}`, { params })
      .pipe(
        tap(user => {
          if (user) {
            localStorage.setItem(this.userKey, JSON.stringify(user));
          }
        })
      );
  }

  register(username: string, password: string): Observable<any> {
    const params = new HttpParams()
      .set('username', username)
      .set('password', password);

    // Using GET as per requirement
    return this.http.get<any>(`${AUTH_CONFIG.baseUrl}${AUTH_CONFIG.endpoints.register}`, { params });
  }

  logout(): void {
    localStorage.removeItem(this.userKey);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.userKey);
  }

  getCurrentUser(): any {
    const user = localStorage.getItem(this.userKey);
    return user ? JSON.parse(user) : null;
  }
}
