import { Component, signal } from '@angular/core';
import { LkTabs, LkTabsContent, LkTabsList, LkTabsTrigger } from 'lk';

@Component({
  selector: 'app-tabs-demo',
  imports: [LkTabs, LkTabsList, LkTabsTrigger, LkTabsContent],
  template: `
    <lk-tabs [(value)]="tab" class="w-full max-w-md">
      <lk-tabs-list>
        <button lkTabsTrigger value="account">Account</button>
        <button lkTabsTrigger value="password">Password</button>
      </lk-tabs-list>
      <lk-tabs-content value="account" class="rounded-md border p-4 text-sm">
        Manage your account details and email preferences.
      </lk-tabs-content>
      <lk-tabs-content value="password" class="rounded-md border p-4 text-sm">
        Update your password and two-factor security settings.
      </lk-tabs-content>
    </lk-tabs>
  `,
})
export class TabsDemoComponent {
  readonly tab = signal('account');
}
