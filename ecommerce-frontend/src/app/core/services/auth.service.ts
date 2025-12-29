import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest, RegisterRequest, User } from '../../models';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = `${environment.apiUrl}/auth`;

    private currentUser = signal<User | null>(null);
    private token = signal<string | null>(null);

    isLoggedIn = computed(() => !!this.token());
    user = computed(() => this.currentUser());

    isAdmin = computed(() => this.currentUser()?.roles.includes('ADMIN') ?? false);
    isAgent = computed(() => this.currentUser()?.roles.includes('AGENT') ?? false);
    isClient = computed(() => this.currentUser()?.roles.includes('CLIENT') ?? false);

    constructor(private http: HttpClient, private router: Router) {
        this.loadStoredAuth();
    }

    private loadStoredAuth(): void {
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
            this.token.set(storedToken);
            this.currentUser.set(JSON.parse(storedUser));
        }
    }

    login(request: LoginRequest): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/login`, request).pipe(
            tap(response => this.handleAuth(response))
        );
    }

    register(request: RegisterRequest): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/register`, request).pipe(
            tap(response => this.handleAuth(response))
        );
    }

    private handleAuth(response: AuthResponse): void {
        const user: User = {
            id: response.id,
            username: response.username,
            email: response.email,
            roles: response.roles
        };

        this.token.set(response.token);
        this.currentUser.set(user);

        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(user));
    }

    logout(): void {
        this.token.set(null);
        this.currentUser.set(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        this.router.navigate(['/']);
    }

    getToken(): string | null {
        return this.token();
    }

    getUserId(): number | null {
        return this.currentUser()?.id ?? null;
    }

    getCurrentUser(): Observable<User> {
        return this.http.get<User>(`${this.apiUrl}/me`).pipe(
            tap(user => this.currentUser.set(user)),
            catchError(err => {
                this.logout();
                return of(err);
            })
        );
    }
}
