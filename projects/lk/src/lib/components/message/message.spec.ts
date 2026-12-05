import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkMessage,
  LkMessageAvatar,
  LkMessageContent,
  LkMessageFooter,
  LkMessageGroup,
  LkMessageHeader,
  type MessageAlign,
} from './message';

describe('LkMessage', () => {
  it('renders message group, alignment, avatar, header, content, and footer slots', async () => {
    @Component({
      imports: [
        LkMessageGroup,
        LkMessage,
        LkMessageAvatar,
        LkMessageContent,
        LkMessageHeader,
        LkMessageFooter,
      ],
      template: `
        <lk-message-group>
          <lk-message [align]="align()">
            <lk-message-avatar>AI</lk-message-avatar>
            <lk-message-content>
              <lk-message-header>Assistant</lk-message-header>
              <div>Hello world</div>
              <lk-message-footer>Just now</lk-message-footer>
            </lk-message-content>
          </lk-message>
        </lk-message-group>
      `,
    })
    class Host {
      readonly align = signal<MessageAlign>('start');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const group = root.querySelector('[data-slot="message-group"]') as HTMLElement;
    const message = root.querySelector('[data-slot="message"]') as HTMLElement;
    const avatar = root.querySelector('[data-slot="message-avatar"]') as HTMLElement;
    const content = root.querySelector('[data-slot="message-content"]') as HTMLElement;
    const header = root.querySelector('[data-slot="message-header"]') as HTMLElement;
    const footer = root.querySelector('[data-slot="message-footer"]') as HTMLElement;

    expect(group).toBeTruthy();
    expect(message.getAttribute('data-align')).toBe('start');
    expect(message.className).toContain('group/message');
    expect(message.className).toContain('data-[align=end]:flex-row-reverse');
    expect(avatar.className).toContain('group-has-data-[slot=message-footer]/message:-translate-y-8');
    expect(content.className).toContain('flex-col');
    expect(header).toBeTruthy();
    expect(footer.className).toContain('group-data-[align=end]/message:justify-end');

    fixture.componentInstance.align.set('end');
    await fixture.whenStable();
    expect(message.getAttribute('data-align')).toBe('end');
  });
});
