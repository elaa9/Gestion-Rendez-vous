import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import {
  LucideAngularModule,
  Mail,
  Lock,
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  Stethoscope
} from 'lucide-angular';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials = { username: '', password: '' };

  readonly Mail = Mail;
  readonly Lock = Lock;
  readonly ArrowRight = ArrowRight;
  readonly HeartPulse = HeartPulse;
  readonly ShieldCheck = ShieldCheck;
  readonly Stethoscope = Stethoscope;

  constructor(private authService: AuthService, private router: Router) { }

  onLogin() {
    this.authService.login(this.credentials).subscribe({
      next: () => {
        Swal.fire({
          title: 'Bienvenue !',
          text: 'Connexion réussie',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
          background: 'var(--card-bg)',
          color: 'var(--text-main)'
        });
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        Swal.fire({
          title: 'Erreur',
          text: 'Identifiants incorrects',
          icon: 'error',
          background: 'var(--card-bg)',
          color: 'var(--text-main)'
        });
      }
    });
  }
}
