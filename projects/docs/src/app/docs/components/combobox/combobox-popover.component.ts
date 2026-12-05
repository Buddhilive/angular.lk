import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkCommand,
  LkCommandEmpty,
  LkCommandGroup,
  LkCommandInput,
  LkCommandItem,
  LkCommandList,
  LkPopover,
  LkPopoverContent,
  LkPopoverTrigger,
} from 'lk';

interface StatusOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-combobox-popover',
  imports: [
    LkButton,
    LkCommand,
    LkCommandEmpty,
    LkCommandGroup,
    LkCommandInput,
    LkCommandItem,
    LkCommandList,
    LkPopover,
    LkPopoverContent,
    LkPopoverTrigger,
  ],
  template: `
    <div class="flex items-center space-x-4">
      <p class="text-sm text-muted-foreground">Status</p>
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
        <lk-popover-content class="w-[200px] p-0" side="right" align="start">
          <lk-command>
            <lk-command-input placeholder="Change status..." />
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
    </div>
  `,
})
export class ComboboxPopoverComponent {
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
