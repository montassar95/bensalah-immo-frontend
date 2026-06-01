import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Bien, BienRequest } from '../models/models';


@Injectable({ providedIn: 'root' })
export class BienService {

  private url = `${environment.apiUrl}/biens`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Bien[]> {
    return this.http.get<Bien[]>(this.url);
  }

  getFeatured(): Observable<Bien[]> {
    return this.http.get<Bien[]>(`${this.url}/featured`);
  }

  getById(id: number): Observable<Bien> {
    return this.http.get<Bien>(`${this.url}/${id}`);
  }

  search(filters: any): Observable<Bien[]> {
    let params = new HttpParams();
    Object.keys(filters).forEach(k => {
      if (filters[k] !== null && filters[k] !== undefined && filters[k] !== '') {
        params = params.set(k, filters[k]);
      }
    });
    return this.http.get<Bien[]>(`${this.url}/search`, { params });
  }

  create(formData: FormData): Observable<Bien> {
    return this.http.post<Bien>(`${this.url}/admin`, formData);
  }

  update(id: number, formData: FormData): Observable<Bien> {
    return this.http.put<Bien>(`${this.url}/admin/${id}`, formData);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/admin/${id}`);
  }
  deleteImage(id: number, imageUrl: string): Observable<any> {
  const params = new HttpParams().set('imageUrl', imageUrl);
  return this.http.delete(`${this.url}/admin/${id}/images`, { params });
}

updateStatut(id: number, statut: string): Observable<any> {
  return this.http.put(
    `${this.url}/admin/${id}/statut?statut=${statut}`, {}
  );
}
}