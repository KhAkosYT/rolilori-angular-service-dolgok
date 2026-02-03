import { Component, OnInit, AfterViewChecked, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from '../../services/message.service';

interface Message {
  sender: string;
  message: string;
  time: string;
}

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './message.html',
  styleUrl: './message.css'
})
export class Messages implements OnInit, AfterViewChecked {
  @ViewChild('scrollMe') private myScrollContainer!: ElementRef;

  clanId: string = '';
  clanName: string = '';

  messages: Message[] = [];
  newMessage: string = '';
  private shouldScroll = false;

  constructor(private messageService: MessageService, private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.clanId = params.get('clanId') || '';
      this.loadMessages();
    });
  }

  ngAfterViewChecked() {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  loadMessages() {
    this.messageService.getMessages(Number(this.clanId))
      .subscribe({
        next: (data) => {
          this.clanName = data.clanName;
          this.messages = data.messages;
          this.shouldScroll = true;
        },
        error: (err) => console.error('Hiba az üzenetek lekérésekor', err)
      });
  }

  scrollToBottom(): void {
    try {
      this.myScrollContainer.nativeElement.scrollTop = this.myScrollContainer.nativeElement.scrollHeight;
    } catch(err) { }
  }

  sendMessage() {
    if (!this.newMessage.trim()) return;

    this.messageService.sendMessage(Number(this.clanId), this.newMessage)
      .subscribe({
        next: () => {
          this.loadMessages();
          this.newMessage = '';
        },
        error: (err) => alert(err.error?.message || 'Hiba az üzenet küldése során')
      });
  }
}
