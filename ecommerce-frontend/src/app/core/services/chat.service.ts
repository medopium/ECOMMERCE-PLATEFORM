import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ChatRequest, ChatResponse, Message, Conversation } from '../../models';

@Injectable({
    providedIn: 'root'
})
export class ChatService {
    private apiUrl = `${environment.apiUrl}/chat`;
    private sessionId: string;

    private messagesSignal = signal<Message[]>([]);
    private isTypingSignal = signal(false);

    messages = computed(() => this.messagesSignal());
    isTyping = computed(() => this.isTypingSignal());

    constructor(private http: HttpClient) {
        this.sessionId = this.getOrCreateSessionId();
    }

    private getOrCreateSessionId(): string {
        let sessionId = localStorage.getItem('chatSessionId');
        if (!sessionId) {
            sessionId = 'chat_' + Math.random().toString(36).substr(2, 9) + Date.now();
            localStorage.setItem('chatSessionId', sessionId);
        }
        return sessionId;
    }

    sendMessage(message: string): Observable<ChatResponse> {
        // Add user message to the list
        const userMessage: Message = {
            id: Date.now(),
            content: message,
            sender: 'USER',
            timestamp: new Date().toISOString()
        };
        this.messagesSignal.update(msgs => [...msgs, userMessage]);
        this.isTypingSignal.set(true);

        const request: ChatRequest = {
            message,
            sessionId: this.sessionId
        };

        return this.http.post<ChatResponse>(this.apiUrl, request).pipe(
            tap(response => {
                // Add bot message to the list
                const botMessage: Message = {
                    id: Date.now() + 1,
                    content: response.message,
                    sender: 'BOT',
                    timestamp: response.timestamp
                };
                this.messagesSignal.update(msgs => [...msgs, botMessage]);
                this.isTypingSignal.set(false);

                // Update session ID if returned
                if (response.sessionId) {
                    this.sessionId = response.sessionId;
                    localStorage.setItem('chatSessionId', response.sessionId);
                }
            })
        );
    }

    clearMessages(): void {
        this.messagesSignal.set([]);
        // Generate new session
        this.sessionId = 'chat_' + Math.random().toString(36).substr(2, 9) + Date.now();
        localStorage.setItem('chatSessionId', this.sessionId);
    }

    // Admin methods
    getAllConversations(): Observable<Conversation[]> {
        return this.http.get<Conversation[]>(`${this.apiUrl}/conversations`);
    }

    getConversation(id: number): Observable<Conversation> {
        return this.http.get<Conversation>(`${this.apiUrl}/conversations/${id}`);
    }
}
