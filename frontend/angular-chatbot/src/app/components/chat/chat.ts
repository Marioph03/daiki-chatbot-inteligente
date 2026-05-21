import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ChatService } from '../../services/chat';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class ChatComponent implements OnInit {

  userMessage = '';

  loading = false;

  chats: any[] = [];

  currentChatIndex = 0;

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {

    const savedChats = localStorage.getItem('daiki_chats');

    if (savedChats) {

      this.chats = JSON.parse(savedChats);

    } else {

      this.chats = [
        {
          title: 'Nuevo Chat',
          messages: []
        }
      ];
    }
  }

  get currentMessages() {
    return this.chats[this.currentChatIndex].messages;
  }

  saveChats() {
    localStorage.setItem(
      'daiki_chats',
      JSON.stringify(this.chats)
    );
  }

  createNewChat() {

    this.chats.unshift({
      title: 'Nuevo Chat',
      messages: []
    });

    this.currentChatIndex = 0;

    this.saveChats();
  }

  selectChat(index: number) {
    this.currentChatIndex = index;
  }

  sendMessage() {

    if (!this.userMessage.trim()) return;

    const currentChat = this.chats[this.currentChatIndex];

    currentChat.messages.push({
      sender: 'user',
      text: this.userMessage
    });

    if (currentChat.messages.length === 1) {
      currentChat.title = this.userMessage.substring(0, 20);
    }

    const message = this.userMessage;

    this.userMessage = '';

    this.loading = true;

    this.chatService.sendMessage(message).subscribe({

      next: (response) => {

        currentChat.messages.push({
          sender: 'bot',
          text: response.response
        });

        this.loading = false;

        this.saveChats();
      },

      error: (error) => {

        console.error(error);

        this.loading = false;
      }
    });

    this.saveChats();
  }
}
