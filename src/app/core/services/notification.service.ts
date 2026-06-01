import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Notification } from '../models/models';

@Injectable({ providedIn: 'root' })
export class NotificationService {

  private url = `${environment.apiUrl}/admin/notifications`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Notification[]> {
    return this.http.get<Notification[]>(this.url);
  }

  getUnread(): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.url}/unread`);
  }

  countUnread(): Observable<{ count: number }> {
    return this.http.get<{ count: number }>(`${this.url}/count`);
  }

  markAsRead(id: number): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}/read`, {});
  }

  markAllAsRead(): Observable<void> {
    return this.http.put<void>(`${this.url}/read-all`, {});
  }
}