import { Component, inject, signal } from '@angular/core';
import {
  LkButton,
  LkCommand,
  LkCommandEmpty,
  LkCommandGroup,
  LkCommandInput,
  LkCommandItem,
  LkCommandList,
  LkDrawer,
  LkDrawerContent,
  LkDrawerTrigger,
  LkPopover,
  LkPopoverContent,
  LkPopoverTrigger,
  MobileService,
} from 'lk';

interface StatusOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-combobox-responsive',
  imports: [
    LkButton,
    LkCommand,
    LkCommandEmpty,
    LkCommandGroup,
    LkCommandInput,
    LkCommandItem,
    LkCommandList,
    LkDrawer,
    LkDrawerContent,
    LkDrawerTrigger,
    LkPopover,
    LkPopoverContent,
    LkPopoverTrigger,
  ],
  template: `
    @if (!mobile.isMobile()) {
      <lk-popover [(open)]="open">
        <button
          lkButton
          variant="outline"
          type="button"
          lkPopoverTrigger
          class="w-[150px] justify-start"
        >
          @if (selectedStatus(); as status) {
            <span>{{ status.label }}</span>
          } @else {
            <span>+ Set status</span>
          }
        </button>
        <lk-popover-content class="w-[200px] p-0" align="start">
          <lk-command>
            <lk-command-input placeholder="Filter status..." />
            <lk-command-list>
              <lk-command-empty>No results found.</lk-command-empty>
              <lk-command-group>
                @for (status of statuses; track status.value) {
                  <lk-command-item [value]="status.value" (select)="onSelect($event)">
                    {{ status.label }}
                  </lk-command-item>
                }
              </lk-command-group>
            </lk-command-list>
          </lk-command>
        </lk-popover-content>
      </lk-popover>
    } @else {
      <lk-drawer [(open)]="open" direction="bottom">
        <button
          lkButton
          variant="outline"
          type="button"
          lkDrawerTrigger
          class="w-[150px] justify-start"
        >
          @if (selectedStatus(); as status) {
            <span>{{ status.label }}</span>
          } @else {
            <span>+ Set status</span>
          }
        </button>
        <lk-drawer-content>
          <div class="mt-4 border-t border-border">
            <lk-command>
              <lk-command-input placeholder="Filter status..." />
              <lk-command-list>
                <lk-command-empty>No results found.</lk-command-empty>
                <lk-command-group>
                  @for (status of statuses; track status.value) {
                    <lk-command-item [value]="status.value" (select)="onSelect($event)">
                      {{ status.label }}
                    </lk-command-item>
                  }
                </lk-command-group>
              </lk-command-list>
            </lk-command>
          </div>
        </lk-drawer-content>
      </lk-drawer>
    }
  `,
})
export class ComboboxResponsiveComponent {
  protected readonly mobile = inject(MobileService);
  protected readonly open = signal(false);
  protected readonly selectedStatus = signal<StatusOption | null>(null);
  protected readonly statuses: readonly StatusOption[] = [
    { value: 'backlog', label: 'Backlog' },
    { value: 'todo', label: 'Todo' },
    { value: 'in progress', label: 'In Progress' },
    { value: 'done', label: 'Done' },
    { value: 'canceled', label: 'Canceled' },
  ];

  protected onSelect(value: string): void {
    this.selectedStatus.set(this.statuses.find((s) => s.value === value) ?? null);
    this.open.set(false);
  }
}
