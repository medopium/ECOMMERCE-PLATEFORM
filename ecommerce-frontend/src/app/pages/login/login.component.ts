import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username = '';
  password = '';
  loading = signal(false);
  error = signal('');

  constructor(private authService: AuthService, private router: Router) { }

  fillDemo(username: string, password: string): void {
    this.username = username;
    this.password = password;
  }

  login(): void {
    if (!this.username || !this.password) return;

    this.loading.set(true);
    this.error.set('');

    this.authService.login({ username: this.username, password: this.password }).subscribe({
      next: (response) => {
        this.loading.set(false);
        // Redirect based on role
        if (response.roles.includes('ADMIN')) {
          this.router.navigate(['/admin']);
        } else if (response.roles.includes('AGENT')) {
          this.router.navigate(['/agent/orders']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set('Invalid username or password');
      }
    });
  }
}
