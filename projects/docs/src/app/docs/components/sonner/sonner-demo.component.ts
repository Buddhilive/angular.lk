import { Component, inject } from '@angular/core';
import { LkButton, LkToaster, LkToastService } from 'lk';

@Component({
  selector: 'app-sonner-demo',
  imports: [LkButton, LkToaster],
  template: `
    <div class="flex flex-wrap gap-2 rounded-lg border border-border bg-card p-6">
      <button lkButton variant="outline" type="button" (click)="showDefault()">Default</button>
      <button lkButton variant="outline" type="button" (click)="showSuccess()">Success</button>
      <button lkButton variant="outline" type="button" (click)="showError()">Error</button>
      <button lkButton variant="outline" type="button" (click)="showAction()">With Action</button>
    </div>
    <lk-toaster />
  `,
})
export class SonnerDemoComponent {
  private readonly toastService = inject(LkToastService);

  showDefault(): void {
    this.toastService.toast('Event has been created', {
      description: 'Sunday, December 03, 2023 at 9:00 AM',
    });
  }

  showSuccess(): void {
    this.toastService.success('Changes saved');
  }

  showError(): void {
    this.toastService.error('Could not save changes');
  }

  showAction(): void {
    this.toastService.toast('Item archived', {
      action: { label: 'Undo', onClick: () => {} },
    });
  }
}
