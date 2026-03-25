import { Component, ChangeDetectorRef  } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EnvioService } from '../../services/envio/envio';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { NgxMaskDirective } from 'ngx-mask';
import { ViacepService } from '../../services/viacep/viacep';

@Component({
  selector: 'app-calculo-frete',
  standalone: true,
  imports: [FormsModule, CommonModule, NgxMaskDirective],
  templateUrl: './calculo-frete.html',
  styleUrl: './calculo-frete.css',
})

export class CalculoFreteComponent {
  nomeRemetente = '';
  cepOrigem = '';
  cepDestino = '';
  larguraCaixa: number | null = null;
  alturaCaixa: number | null = null;
  comprimentoCaixa: number | null = null;
  endereco = '';
  enderecoDestino = '';
  buscandoCepDestino = false;

  resultado: any = null;
  erro = '';
  carregando = false;
  tentouEnviar = false;

  constructor(
    private envioService: EnvioService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private viacepService: ViacepService
  ) {}

  sair() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  validarFormulario(): boolean {
    if (!this.nomeRemetente || 
        !this.cepOrigem || 
        !this.cepDestino || 
        !this.larguraCaixa || 
        !this.alturaCaixa || 
        !this.comprimentoCaixa) {
      this.erro = 'Preencha todos os campos obrigatórios';
      return false;
    }

    const cepOrigemLimpo = this.cepOrigem.replace('-', '');
    const cepDestinoLimpo = this.cepDestino.replace('-', '');

    if (cepOrigemLimpo.length !== 8) {
      this.erro = 'CEP de origem deve ter 8 dígitos';
      return false;
    }

    if (cepDestinoLimpo.length !== 8) {
      this.erro = 'CEP de destino deve ter 8 dígitos';
      return false;
    }

    return true;
  }
  
  calcular() {
    this.tentouEnviar = true;
    this.erro = '';

    console.log('1 - Iniciando validação');
    
    if (!this.validarFormulario()) {
      console.log('2 - Validação falhou');
      return;
    }

    console.log('3 - Validação OK, iniciando requisição');
    this.resultado = null;
    this.carregando = true;

    const dados = {
      nomeRemetente: this.nomeRemetente,
      cepOrigem: this.cepOrigem.replace('-', ''),
      cepDestino: this.cepDestino.replace('-', ''),
      larguraCaixa: this.larguraCaixa!,
      alturaCaixa: this.alturaCaixa!,
      comprimentoCaixa: this.comprimentoCaixa!,
      endereco: this.endereco || undefined
    };

    console.log('4 - Dados preparados:', dados);

    this.envioService.calcularFrete(dados).subscribe({
      next: (response) => {
        console.log('5 - NEXT: Resposta recebida:', response);
        this.resultado = response;
        this.carregando = false;
        console.log('6 - carregando agora é:', this.carregando);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('7 - ERROR:', err);
        console.error('Erro:', err);
        this.erro = err.error?.mensagem || 'Erro ao calcular frete';
        this.carregando = false;
        console.log('8 - carregando agora é:', this.carregando);
        this.cdr.detectChanges();
      },
      complete: () => { 
        console.log('9 - COMPLETE executou');
      this.carregando = false;
      console.log('10 - carregando agora é:', this.carregando);
    }
    });
  }

  buscarCepDestino() {
    const cepLimpo = this.cepDestino.replace(/\D/g, '');
    
    console.log('Iniciando busca no ViaCEP para:', cepLimpo);
    this.buscandoCepDestino = true;
    this.erro = '';
  
    this.viacepService.buscarCep(cepLimpo).subscribe({
    next: (response) => {
      console.log('RESPOSTA VIACEP:', response);
      if (!response.erro) {
        this.endereco = `${response.logradouro}, ${response.bairro} - ${response.localidade}/${response.uf}`;
        console.log('Endereço preenchido:', this.endereco);
      } else {
        this.endereco = '';
        this.erro = 'CEP de origem não encontrado';
      }
      this.buscandoCepDestino = false;
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.error('ERRO VIACEP:', err);
      this.erro = 'Erro ao buscar CEP';
      this.endereco = '';
      this.buscandoCepDestino = false;
      this.cdr.detectChanges();
    }
  });
}

  onCepDestinoChange() {
  console.log('CEP digitado:', this.cepDestino);
  const cepLimpo = this.cepDestino.replace(/\D/g, '');
  console.log('CEP limpo:', cepLimpo);
  console.log('Tamanho:', cepLimpo.length);

  if (cepLimpo.length === 8) {
    console.log('Vai buscar endereço!');
    this.buscarCepDestino();
  } else {
    this.endereco = '';
    }
  }

  
}
