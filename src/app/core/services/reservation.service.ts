import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { ReservationRequest, ReservationResponse } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ReservationService {

  private url = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  create(request: ReservationRequest): Observable<ReservationResponse> {
    return this.http.post<ReservationResponse>(
      `${this.url}/reservations`, request
    );
  }

  getAll(): Observable<ReservationResponse[]> {
    return this.http.get<ReservationResponse[]>(
      `${this.url}/admin/reservations`
    );
  }

  updateStatut(id: number, statut: string): Observable<ReservationResponse> {
    return this.http.put<ReservationResponse>(
      `${this.url}/admin/reservations/${id}/statut?statut=${statut}`, {}
    );
  }

  getByBienId(bienId: number): Observable<ReservationResponse[]> {
    return this.http.get<ReservationResponse[]>(
      `${this.url}/admin/reservations`
    ).pipe(
      map(reservations => reservations.filter(r => r.bienId === bienId))
    );
  }
}