import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { RouterLink } from '@angular/router';

imports: [RouterLink]

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  sair() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}