import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  // Játékok keresése (search query paraméterrel)
  getGames(search?: string): Observable<any> {
    const params: any = {};
    if (search) {
      params.search = search;
    }
    return this.http.get(`${this.apiUrl}/games`, { params });
  }

  // Népszerű játékok lekérése
  getFamousGames(): Observable<any> {
    return this.http.get(`${this.apiUrl}/famous-games`);
  }

  // Új játék feltöltése (Admin funkció, FormData a logó miatt)
  uploadGame(gameData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/admin/upload-game`, gameData);
  }
}
