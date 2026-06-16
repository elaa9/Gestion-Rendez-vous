import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RendezVous } from '../models/models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RendezVousService {
  private apiUrl = `${environment.apiUrl}/rendezvous`;

  constructor(private http: HttpClient) { }

  getAll(filters?: { date?: string, patientId?: string }): Observable<RendezVous[]> {
    let url = this.apiUrl;
    if (filters) {
      const params = new URLSearchParams();
      if (filters.date) params.append('date', filters.date);
      if (filters.patientId) params.append('patientId', filters.patientId);
      url += `?${params.toString()}`;
    }
    return this.http.get<RendezVous[]>(url);
  }

  getById(id: string): Observable<RendezVous> {
    return this.http.get<RendezVous>(`${this.apiUrl}/${id}`);
  }

  create(rv: RendezVous): Observable<RendezVous> {
    return this.http.post<RendezVous>(this.apiUrl, rv);
  }

  update(id: string, rv: RendezVous): Observable<RendezVous> {
    return this.http.put<RendezVous>(`${this.apiUrl}/${id}`, rv);
  }

  delete(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
