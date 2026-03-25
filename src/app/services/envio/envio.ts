import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface CalculoFreteRequest {
  nomeRemetente: string;
  cepOrigem: string;
  cepDestino: string;
  larguraCaixa: number;
  alturaCaixa: number;
  comprimentoCaixa: number;
  endereco?: string;
}

interface CalculoFreteResponse {
  id?: number;
  nomeRemetente?: string;
  cepOrigem?: string;
  cepDestino?: string;
  larguraCaixa?: number;
  alturaCaixa?: number;
  comprimentoCaixa?: number;
  endereco?: string;
  mensagem?: string;
  frete?: FreteInfo;
  
}

interface FreteInfo {
  valorPAC?: number;
  prazoPAC?: number;
  valorSEDEX?: number;
  prazoSEDEX?: number;
}

@Injectable({
  providedIn: 'root'
})
export class EnvioService {
  private apiUrl = 'http://localhost:8080/envios';

  constructor(private http: HttpClient) {}

  calcularFrete(dados: CalculoFreteRequest): Observable<CalculoFreteResponse> {
    return this.http.post<CalculoFreteResponse>(this.apiUrl, dados);
  }

  listarEnvios(): Observable<CalculoFreteResponse[]> {
  return this.http.get<CalculoFreteResponse[]>(this.apiUrl);
  }

  buscarEnvioPorId(id: number): Observable<CalculoFreteResponse> {
  return this.http.get<CalculoFreteResponse>(`${this.apiUrl}/${id}`);
}

atualizarEnvio(id: number, dados: CalculoFreteRequest): Observable<CalculoFreteResponse> {
  return this.http.put<CalculoFreteResponse>(`${this.apiUrl}/${id}`, dados);
}

deletarEnvio(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${id}`);
}
}