import { Component } from '@angular/core';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username = '';
  password = '';
  erro = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  fazerLogin() {
    this.authService.login(this.username, this.password).subscribe({
      next: (response) => {
        console.log('Token recebido:', response.token);
        this.router.navigate(['/home']); // redireciona após login
      },
      error: (err) => {
        console.error('Erro no login:', err);
        this.erro = 'Usuário ou senha inválidos';
      }
    });
  }
}