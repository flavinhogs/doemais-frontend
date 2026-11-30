
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Campanha, NovaCampanha } from '../models/campanha';
@Injectable({
  providedIn: 'root'
})
export class CampanhaService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/campanhas';

  listarCampanhas(): Observable<Campanha[]> {
    return this.http.get<Campanha[]>(this.apiUrl);
  }

  cadastrar(campanha: NovaCampanha): Observable<Campanha> {
    return this.http.post<Campanha>(this.apiUrl, campanha);
  }

  atualizar(id: number, campanha: Campanha): Observable<Campanha> {
    return this.http.put<Campanha>(`${this.apiUrl}/${id}`, campanha);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
