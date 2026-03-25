import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { CalculoFreteComponent } from './components/calculo-frete/calculo-frete';
import { authGuard } from './guards/auth-guard';
import { HistoricoEnviosComponent } from './components/historico-envios/historico-envios';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent, canActivate: [authGuard] },
  { path: 'calculo-frete', component: CalculoFreteComponent },
  { path: 'historico', component: HistoricoEnviosComponent, canActivate: [authGuard] },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];