import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Habito, HabitoLog } from '../models/habito.model';

@Injectable({
  providedIn: 'root',
})
export class HabitosService {
  private readonly endpoint = `${environment.apiUrl}/habitos`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Habito[]> {
    return this.http.get<Habito[]>(this.endpoint);
  }

  getById(id: string): Observable<Habito> {
    return this.http.get<Habito>(`${this.endpoint}/${id}`);
  }

  create(data: Omit<Habito, '_id'>): Observable<Habito> {
    return this.http.post<Habito>(this.endpoint, data);
  }

  update(id: string, data: Partial<Omit<Habito, '_id'>>): Observable<Habito> {
    return this.http.put<Habito>(`${this.endpoint}/${id}`, data);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }

  addLog(id: string, log: HabitoLog): Observable<Habito> {
    return this.http.post<Habito>(`${this.endpoint}/${id}/logs`, log);
  }
}
