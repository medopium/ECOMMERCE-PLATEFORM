import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Order, OrderRequest } from '../../models';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class OrderService {
    private apiUrl = `${environment.apiUrl}/orders`;

    constructor(private http: HttpClient, private authService: AuthService) { }

    private getHeaders(): HttpHeaders {
        let headers = new HttpHeaders();
        const userId = this.authService.getUserId();
        if (userId) {
            headers = headers.set('X-User-Id', userId.toString());
        }
        return headers;
    }

    createOrder(orderRequest: OrderRequest): Observable<Order> {
        return this.http.post<Order>(
            `${this.apiUrl}/create`,
            orderRequest,
            { headers: this.getHeaders() }
        );
    }

    getAllOrders(): Observable<Order[]> {
        return this.http.get<Order[]>(this.apiUrl);
    }

    getPendingOrders(): Observable<Order[]> {
        return this.http.get<Order[]>(`${this.apiUrl}/pending`);
    }

    getOrdersByUser(userId: number): Observable<Order[]> {
        return this.http.get<Order[]>(`${this.apiUrl}/user/${userId}`);
    }

    getOrdersByEmail(email: string): Observable<Order[]> {
        return this.http.get<Order[]>(`${this.apiUrl}/email/${email}`);
    }

    getOrder(id: number): Observable<Order> {
        return this.http.get<Order>(`${this.apiUrl}/${id}`);
    }

    confirmOrder(id: number): Observable<Order> {
        return this.http.put<Order>(`${this.apiUrl}/${id}/confirm`, {});
    }

    cancelOrder(id: number): Observable<Order> {
        return this.http.put<Order>(`${this.apiUrl}/${id}/cancel`, {});
    }
}
