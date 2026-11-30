
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Inscricao } from '../models/inscricao';

@Injectable({
  providedIn: 'root'
})
export class InscricaoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/inscricoes';

  cadastrar(inscricao: Inscricao): Observable<Inscricao> {
    return this.http.post<Inscricao>(this.apiUrl, inscricao);
  }

  listar(): Observable<Inscricao[]> {
    return this.http.get<Inscricao[]>(this.apiUrl);
  }
}
