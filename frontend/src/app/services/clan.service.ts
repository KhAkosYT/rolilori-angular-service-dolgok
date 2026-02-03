import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClanService {
  private apiUrl = environment.apiUrl; // Alap API URL (pl. http://192.168.x.x:3000/api)

  constructor(private http: HttpClient) { }

  // Új klán létrehozása
  createClan(clanData: { clanName: string, gameId: number, description: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/clans`, clanData);
  }

  // Összes klán lekérése (opcionális játék szűréssel)
  getClans(gameId?: number): Observable<any> {
    const params: any = {};
    if (gameId) {
      params.game = gameId;
    }
    return this.http.get(`${this.apiUrl}/clans`, { params });
  }

  // Egy konkrét klán lekérése ID alapján
  getClan(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/clans/${id}`);
  }

  // Klán törlése
  deleteClan(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/clans/${id}`);
  }

  // Klán szerkesztése
  updateClan(id: number, clanData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/clans/${id}`, clanData);
  }

  // Csatlakozás klánhoz
  joinClan(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/clans/${id}/join`, {});
  }

  // Kilépés klánból
  leaveClan(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/clans/${id}/leave`, {});
  }

  // Híres klánok lekérése (főoldalra)
  getFamousClans(): Observable<any> {
    return this.http.get(`${this.apiUrl}/famous-clans`);
  }
}
