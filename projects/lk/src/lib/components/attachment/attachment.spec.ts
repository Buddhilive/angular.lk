import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkAttachment,
  LkAttachmentAction,
  LkAttachmentActions,
  LkAttachmentContent,
  LkAttachmentDescription,
  LkAttachmentGroup,
  LkAttachmentMedia,
  LkAttachmentTitle,
  LkAttachmentTrigger,
  type AttachmentMediaVariant,
  type AttachmentOrientation,
  type AttachmentSize,
  type AttachmentState,
} from './attachment';

describe('LkAttachment', () => {
  it('renders states, sizes, orientations, media variants, and isolates action clicks from trigger', async () => {
    @Component({
      imports: [
        LkAttachmentGroup,
        LkAttachment,
        LkAttachmentMedia,
        LkAttachmentContent,
        LkAttachmentTitle,
        LkAttachmentDescription,
        LkAttachmentActions,
        LkAttachmentAction,
        LkAttachmentTrigger,
      ],
      template: `
        <lk-attachment-group>
          <lk-attachment [state]="state()" [size]="size()" [orientation]="orientation()">
            <button lkAttachmentTrigger (click)="onTrigger()">Open</button>
            <lk-attachment-media [variant]="mediaVariant()">📄</lk-attachment-media>
            <lk-attachment-content>
              <span lkAttachmentTitle>report.pdf</span>
              <span lkAttachmentDescription>2.4 MB</span>
            </lk-attachment-content>
            <lk-attachment-actions>
              <button lkAttachmentAction (click)="onAction()">Remove</button>
            </lk-attachment-actions>
          </lk-attachment>
        </lk-attachment-group>
      `,
    })
    class Host {
      readonly state = signal<AttachmentState>('done');
      readonly size = signal<AttachmentSize>('default');
      readonly orientation = signal<AttachmentOrientation>('horizontal');
      readonly mediaVariant = signal<AttachmentMediaVariant>('icon');
      triggerCount = 0;
      actionCount = 0;

      onTrigger() {
        this.triggerCount++;
      }
      onAction() {
        this.actionCount++;
      }
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const group = root.querySelector('[data-slot="attachment-group"]') as HTMLElement;
    const attachment = root.querySelector('[data-slot="attachment"]') as HTMLElement;
    const media = root.querySelector('[data-slot="attachment-media"]') as HTMLElement;
    const title = root.querySelector('[data-slot="attachment-title"]') as HTMLElement;
    const actions = root.querySelector('[data-slot="attachment-actions"]') as HTMLElement;
    const actionBtn = root.querySelector('[data-slot="attachment-action"]') as HTMLButtonElement;
    const triggerBtn = root.querySelector('[data-slot="attachment-trigger"]') as HTMLButtonElement;

    expect(group.className).toContain('scroll-fade-x');
    expect(attachment.getAttribute('data-state')).toBe('done');
    expect(attachment.getAttribute('data-size')).toBe('default');
    expect(attachment.getAttribute('data-orientation')).toBe('horizontal');
    expect(media.getAttribute('data-variant')).toBe('icon');
    expect(title.className).toContain('group-data-[state=uploading]/attachment:shimmer');
    expect(actions.className).toContain('z-20');
    expect(triggerBtn.className).toContain('z-10');
    expect(triggerBtn.getAttribute('type')).toBe('button');

    actionBtn.click();
    expect(fixture.componentInstance.actionCount).toBe(1);
    expect(fixture.componentInstance.triggerCount).toBe(0);

    triggerBtn.click();
    expect(fixture.componentInstance.triggerCount).toBe(1);

    fixture.componentInstance.state.set('error');
    fixture.componentInstance.size.set('xs');
    fixture.componentInstance.orientation.set('vertical');
    fixture.componentInstance.mediaVariant.set('image');
    await fixture.whenStable();

    expect(attachment.getAttribute('data-state')).toBe('error');
    expect(attachment.getAttribute('data-size')).toBe('xs');
    expect(attachment.getAttribute('data-orientation')).toBe('vertical');
    expect(media.getAttribute('data-variant')).toBe('image');
  });
});
