import { Component, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../core/services/chat.service';
import { Product } from '../../models';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.css'
})
export class ChatbotComponent implements AfterViewChecked {
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;

  isOpen = false;
  userMessage = '';
  suggestedProducts: Product[] = [];

  constructor(public chatService: ChatService) { }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  toggleChat(): void {
    this.isOpen = !this.isOpen;
  }

  sendMessage(event: Event): void {
    event.preventDefault();
    if (!this.userMessage.trim()) return;

    const message = this.userMessage;
    this.userMessage = '';
    this.suggestedProducts = [];

    this.chatService.sendMessage(message).subscribe(response => {
      if (response.suggestedProducts?.length) {
        this.suggestedProducts = response.suggestedProducts;
      }
    });
  }

  sendQuickMessage(message: string): void {
    this.userMessage = message;
    this.sendMessage(new Event('submit'));
  }

  clearChat(): void {
    this.chatService.clearMessages();
    this.suggestedProducts = [];
  }

  formatMessage(content: string): string {
    return content.replace(/\n/g, '<br>');
  }

  private scrollToBottom(): void {
    if (this.messagesContainer) {
      const container = this.messagesContainer.nativeElement;
      container.scrollTop = container.scrollHeight;
    }
  }
}
