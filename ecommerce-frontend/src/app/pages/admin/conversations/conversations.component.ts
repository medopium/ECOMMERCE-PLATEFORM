import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatService } from '../../../core/services/chat.service';
import { Conversation } from '../../../models';

@Component({
  selector: 'app-conversations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './conversations.component.html',
  styleUrl: './conversations.component.css'
})
export class ConversationsComponent implements OnInit {
  conversations = signal<Conversation[]>([]);
  selectedConversation = signal<Conversation | null>(null);

  constructor(private chatService: ChatService) { }

  ngOnInit(): void { this.chatService.getAllConversations().subscribe(c => this.conversations.set(c)); }
  selectConversation(conv: Conversation): void { this.selectedConversation.set(conv); }
}
