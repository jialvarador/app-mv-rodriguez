import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Objetivo, TareaObjetivo } from '../models/objetivo.model';

@Injectable({
  providedIn: 'root',
})
export class ObjetivosService {
  private readonly endpoint = `${environment.apiUrl}/objetivos`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Objetivo[]> {
    return this.http.get<Objetivo[]>(this.endpoint);
  }

  getById(id: string): Observable<Objetivo> {
    return this.http.get<Objetivo>(`${this.endpoint}/${id}`);
  }

  create(data: Omit<Objetivo, '_id'>): Observable<Objetivo> {
    return this.http.post<Objetivo>(this.endpoint, data);
  }

  update(id: string, data: Partial<Omit<Objetivo, '_id'>>): Observable<Objetivo> {
    return this.http.put<Objetivo>(`${this.endpoint}/${id}`, data);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }

  addTarea(id: string, tarea: TareaObjetivo): Observable<Objetivo> {
    return this.http.post<Objetivo>(`${this.endpoint}/${id}/tareas`, tarea);
  }
}
