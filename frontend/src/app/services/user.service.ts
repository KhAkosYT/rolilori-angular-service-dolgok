import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Itt állítjuk be az alap URL-t a /users végponthoz
  private apiUrl = environment.apiUrl + '/users';

  constructor(private http: HttpClient) { }

  // Regisztrációs kérés
  register(userData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  // Bejelentkezési kérés
  login(credentials: {username: string, password: string}): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  // Kijelentkezés
  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, {});
  }

  // Profil adatok lekérése
  getProfile(): Observable<any> {
    return this.http.get(`${this.apiUrl}/profile`);
  }

  // Profil frissítése (FormData-t vár a képfeltöltés miatt)
  updateProfile(profileData: FormData): Observable<any> {
    return this.http.put(`${this.apiUrl}/profile`, profileData);
  }
}
