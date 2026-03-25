import { Component, OnInit, ChangeDetectorRef  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { EnvioService } from '../../services/envio/envio';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'app-historico-envios',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './historico-envios.html',
  styleUrl: './historico-envios.css'
})
export class HistoricoEnviosComponent implements OnInit {
  envios: any[] = [];
  carregando = false;
  erro = '';

  constructor(
    private envioService: EnvioService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.carregarHistorico();
  }

  carregarHistorico() {
  this.carregando = true;
  this.erro = '';

  this.envioService.listarEnvios().subscribe({
    next: (response) => {
      console.log('Histórico:', response);
      this.envios = response;
      this.carregando = false;
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.error('Erro ao carregar histórico:', err);
      this.erro = 'Erro ao carregar histórico de envios';
      this.carregando = false;
      this.cdr.detectChanges();
      }
    });
  }

  sair() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
