import { Component } from '@angular/core';
import { FileTextIcon, LoaderCircleIcon, LucideAngularModule, XIcon } from 'lucide-angular';
import {
  LkAttachment,
  LkAttachmentAction,
  LkAttachmentActions,
  LkAttachmentContent,
  LkAttachmentDescription,
  LkAttachmentGroup,
  LkAttachmentMedia,
  LkAttachmentTitle,
} from 'lk';

@Component({
  selector: 'app-attachment-demo',
  imports: [
    LucideAngularModule,
    LkAttachmentGroup,
    LkAttachment,
    LkAttachmentMedia,
    LkAttachmentContent,
    LkAttachmentTitle,
    LkAttachmentDescription,
    LkAttachmentActions,
    LkAttachmentAction,
  ],
  template: `
    <lk-attachment-group class="max-w-lg">
      <lk-attachment state="done">
        <lk-attachment-media>
          <lucide-icon [img]="FileTextIcon" class="size-4" />
        </lk-attachment-media>
        <lk-attachment-content>
          <span lkAttachmentTitle>architecture-spec.pdf</span>
          <span lkAttachmentDescription>1.8 MB</span>
        </lk-attachment-content>
        <lk-attachment-actions>
          <button lkAttachmentAction aria-label="Remove attachment">
            <lucide-icon [img]="XIcon" class="size-3.5" />
          </button>
        </lk-attachment-actions>
      </lk-attachment>

      <lk-attachment state="uploading">
        <lk-attachment-media>
          <lucide-icon [img]="LoaderCircleIcon" class="size-4 animate-spin" />
        </lk-attachment-media>
        <lk-attachment-content>
          <span lkAttachmentTitle>quarterly-metrics.csv</span>
          <span lkAttachmentDescription>Uploading 64%...</span>
        </lk-attachment-content>
      </lk-attachment>

      <lk-attachment state="error">
        <lk-attachment-media>
          <lucide-icon [img]="FileTextIcon" class="size-4" />
        </lk-attachment-media>
        <lk-attachment-content>
          <span lkAttachmentTitle>oversized-archive.zip</span>
          <span lkAttachmentDescription>Exceeds 25 MB limit</span>
        </lk-attachment-content>
      </lk-attachment>
    </lk-attachment-group>
  `,
})
export class AttachmentDemoComponent {
  protected readonly FileTextIcon = FileTextIcon;
  protected readonly LoaderCircleIcon = LoaderCircleIcon;
  protected readonly XIcon = XIcon;
}
