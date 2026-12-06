import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkConversation,
  LkConversationContent,
  LkConversationDownload,
  LkConversationEmptyState,
  LkConversationScrollButton,
  messagesToMarkdown,
  type ConversationMessageExport,
} from './conversation';
import { LkMessageScrollerController } from '../message-scroller/message-scroller.service';

describe('LkConversation', () => {
  it('formats markdown transcript cleanly via messagesToMarkdown', () => {
    const md = messagesToMarkdown([
      { role: 'User', content: 'Hi', timestamp: '10:00' },
      { role: 'Assistant', content: 'Hello!' },
    ]);
    expect(md).toContain('### User (10:00)');
    expect(md).toContain('### Assistant');
  });

  it('renders conversation viewport, empty state, scroll button, and download action', async () => {
    @Component({
      imports: [
        LkConversation,
        LkConversationContent,
        LkConversationEmptyState,
        LkConversationScrollButton,
        LkConversationDownload,
      ],
      template: `
        <lk-conversation>
          <lk-conversation-content>
            <lk-conversation-empty-state title="Start a chat" description="Ask anything" />
          </lk-conversation-content>
          <button lkConversationScrollButton></button>
          <button lkConversationDownload [messages]="messages()" (downloaded)="onDownloaded($event)"></button>
        </lk-conversation>
      `,
    })
    class Host {
      readonly messages = signal<ConversationMessageExport[]>([
        { role: 'User', content: 'Test prompt' },
      ]);
      exported = '';
      onDownloaded(md: string): void {
        this.exported = md;
      }
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[data-slot="conversation"]')?.getAttribute('role')).toBe('log');
    expect(root.querySelector('[data-slot="conversation-empty-state"]')?.textContent).toContain(
      'Start a chat',
    );

    const downloadBtn = root.querySelector('[data-slot="conversation-download"]') as HTMLButtonElement;
    downloadBtn.click();
    expect(fixture.componentInstance.exported).toContain('Test prompt');

    const convEl = root.querySelector('lk-conversation') as HTMLElement;
    const scrollerEl = root.querySelector('lk-message-scroller') as HTMLElement;
    expect(convEl).toBeTruthy();
    expect(scrollerEl).toBeTruthy();
    const convCtrl = fixture.debugElement
      .query((de) => de.nativeElement === convEl)!
      .injector.get(LkMessageScrollerController);
    const scrollerCtrl = fixture.debugElement
      .query((de) => de.nativeElement === scrollerEl)!
      .injector.get(LkMessageScrollerController);
    expect(scrollerCtrl).toBe(convCtrl);
  });
});
