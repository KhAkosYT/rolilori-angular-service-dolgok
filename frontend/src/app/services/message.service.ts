import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private apiUrl = environment.apiUrl + '/messages';

  constructor(private http: HttpClient) { }

  // Üzenetek lekérése egy adott klánhoz
  getMessages(clanId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${clanId}`);
  }

  // Üzenet küldése
  sendMessage(clanId: number, message: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/${clanId}`, { message });
  }
}
