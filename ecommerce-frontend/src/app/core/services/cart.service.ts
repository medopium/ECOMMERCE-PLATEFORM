import { Injectable, signal, computed } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Cart, CartItem } from '../../models';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private apiUrl = `${environment.apiUrl}/cart`;
    private sessionId: string;

    private cartSignal = signal<Cart | null>(null);

    cart = computed(() => this.cartSignal());
    cartItemCount = computed(() => this.cartSignal()?.totalItems ?? 0);
    cartTotal = computed(() => this.cartSignal()?.totalPrice ?? 0);

    constructor(private http: HttpClient, private authService: AuthService) {
        this.sessionId = this.getOrCreateSessionId();
        this.loadCart();
    }

    private getOrCreateSessionId(): string {
        let sessionId = localStorage.getItem('sessionId');
        if (!sessionId) {
            sessionId = 'session_' + Math.random().toString(36).substr(2, 9) + Date.now();
            localStorage.setItem('sessionId', sessionId);
        }
        return sessionId;
    }

    private getHeaders(): HttpHeaders {
        let headers = new HttpHeaders().set('X-Session-Id', this.sessionId);
        const userId = this.authService.getUserId();
        if (userId) {
            headers = headers.set('X-User-Id', userId.toString());
        }
        return headers;
    }

    loadCart(): void {
        this.getCart().subscribe();
    }

    getCart(): Observable<Cart> {
        return this.http.get<Cart>(this.apiUrl, { headers: this.getHeaders() }).pipe(
            tap(cart => this.cartSignal.set(cart))
        );
    }

    addToCart(productId: number, quantity: number = 1): Observable<Cart> {
        return this.http.post<Cart>(
            `${this.apiUrl}/add`,
            { productId, quantity },
            { headers: this.getHeaders() }
        ).pipe(
            tap(cart => this.cartSignal.set(cart))
        );
    }

    updateCartItem(itemId: number, quantity: number): Observable<Cart> {
        return this.http.put<Cart>(
            `${this.apiUrl}/item/${itemId}?quantity=${quantity}`,
            {},
            { headers: this.getHeaders() }
        ).pipe(
            tap(cart => this.cartSignal.set(cart))
        );
    }

    removeFromCart(itemId: number): Observable<Cart> {
        return this.http.delete<Cart>(
            `${this.apiUrl}/item/${itemId}`,
            { headers: this.getHeaders() }
        ).pipe(
            tap(cart => this.cartSignal.set(cart))
        );
    }

    clearCart(): Observable<void> {
        return this.http.delete<void>(
            `${this.apiUrl}/clear`,
            { headers: this.getHeaders() }
        ).pipe(
            tap(() => this.cartSignal.set(null))
        );
    }

    getSessionId(): string {
        return this.sessionId;
    }
}
