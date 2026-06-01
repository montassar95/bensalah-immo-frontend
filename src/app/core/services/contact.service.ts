import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ContactRequest } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ContactService {

  private url = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  send(request: ContactRequest): Observable<any> {
    return this.http.post(`${this.url}/contact`, request);
  }

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/admin/contact`);
  }

  markAsRead(id: number): Observable<void> {
    return this.http.put<void>(`${this.url}/admin/contact/${id}/lu`, {});
  }
}