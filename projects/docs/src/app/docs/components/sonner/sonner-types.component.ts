import { Component, inject } from '@angular/core';
import { LkButton, LkToaster, LkToastService } from 'lk';

@Component({
  selector: 'app-sonner-types',
  imports: [LkButton, LkToaster],
  template: `
    <div class="flex flex-wrap gap-2 rounded-lg border border-border bg-card p-6">
      <button lkButton variant="outline" type="button" (click)="showDefault()">Default</button>
      <button lkButton variant="outline" type="button" (click)="showSuccess()">Success</button>
      <button lkButton variant="outline" type="button" (click)="showInfo()">Info</button>
      <button lkButton variant="outline" type="button" (click)="showWarning()">Warning</button>
      <button lkButton variant="outline" type="button" (click)="showError()">Error</button>
      <button lkButton variant="outline" type="button" (click)="showPromise()">Promise</button>
    </div>
    <lk-toaster />
  `,
})
export class SonnerTypesComponent {
  private readonly toastService = inject(LkToastService);

  showDefault(): void {
    this.toastService.toast('Event has been created');
  }

  showSuccess(): void {
    this.toastService.success('Event has been created');
  }

  showInfo(): void {
    this.toastService.info('Be at the area 10 minutes before the event time');
  }

  showWarning(): void {
    this.toastService.warning('Event start time cannot be earlier than 8am');
  }

  showError(): void {
    this.toastService.error('Event has not been created');
  }

  showPromise(): void {
    void this.toastService.promise<{ name: string }>(
      () => new Promise((resolve) => setTimeout(() => resolve({ name: 'Event' }), 2000)),
      {
        loading: 'Loading...',
        success: (data) => `${data.name} has been created`,
        error: 'Error',
      },
    );
  }
}
