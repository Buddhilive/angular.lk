import { Component, computed, signal } from '@angular/core';
import { ArrowUpIcon, ChevronDownIcon, LucideAngularModule, PlusIcon } from 'lucide-angular';
import {
  LkDropdownMenuContent,
  LkDropdownMenuGroup,
  LkDropdownMenuLabel,
  LkDropdownMenuRadioGroup,
  LkDropdownMenuRadioItem,
  LkDropdownMenuSeparator,
  LkDropdownMenuTrigger,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupButton,
  LkInputGroupTextarea,
} from 'lk';

interface ModelProviderGroup {
  readonly name: string;
  readonly models: readonly { readonly id: string; readonly name: string }[];
}

@Component({
  selector: 'app-model-selector-demo',
  imports: [
    LucideAngularModule,
    LkInputGroup,
    LkInputGroupTextarea,
    LkInputGroupAddon,
    LkInputGroupButton,
    LkDropdownMenuTrigger,
    LkDropdownMenuContent,
    LkDropdownMenuGroup,
    LkDropdownMenuLabel,
    LkDropdownMenuRadioGroup,
    LkDropdownMenuRadioItem,
    LkDropdownMenuSeparator,
  ],
  template: `
    <div class="mx-auto w-full max-w-lg py-4">
      <form (submit)="onSubmit($event)">
        <lk-input-group>
          <textarea
            lkInputGroupTextarea
            [value]="text()"
            (input)="onTextInput($event)"
            (keydown)="onKeydown($event)"
            placeholder="Ask the agent to change your code..."
            class="p-3"
          ></textarea>
          <lk-input-group-addon align="block-end">
            <button
              lkInputGroupButton
              type="button"
              size="icon-sm"
              variant="outline"
              class="rounded-full"
              aria-label="Attach"
            >
              <lucide-icon [img]="PlusIcon" class="size-4" aria-hidden="true" />
            </button>

            <button
              lkInputGroupButton
              type="button"
              size="sm"
              variant="outline"
              class="ml-auto"
              [lkDropdownMenuTrigger]="modelMenu"
              align="start"
              [attr.aria-label]="'Model: ' + currentModel().name"
            >
              <span>{{ currentModel().name }}</span>
              <lucide-icon [img]="ChevronDownIcon" class="size-3.5 opacity-60" aria-hidden="true" />
            </button>

            <button
              lkInputGroupButton
              type="button"
              size="sm"
              variant="outline"
              [lkDropdownMenuTrigger]="effortMenu"
              align="start"
              [attr.aria-label]="'Effort: ' + currentEffort().name"
            >
              <span class="text-muted-foreground">Effort</span>
              <span>{{ currentEffort().name }}</span>
              <lucide-icon [img]="ChevronDownIcon" class="size-3.5 opacity-60" aria-hidden="true" />
            </button>

            <button
              lkInputGroupButton
              type="submit"
              size="icon-sm"
              variant="default"
              class="rounded-full"
              [disabled]="!canSend()"
              aria-label="Send message"
            >
              <lucide-icon [img]="ArrowUpIcon" class="size-4" aria-hidden="true" />
            </button>
          </lk-input-group-addon>
        </lk-input-group>
      </form>

      <ng-template #modelMenu>
        <lk-dropdown-menu-content class="w-48">
          <lk-dropdown-menu-radio-group [(value)]="model">
            @for (provider of providers; track provider.name; let i = $index) {
              @if (i > 0) {
                <lk-dropdown-menu-separator />
              }
              <lk-dropdown-menu-group>
                <lk-dropdown-menu-label>{{ provider.name }}</lk-dropdown-menu-label>
                @for (item of provider.models; track item.id) {
                  <button lkDropdownMenuRadioItem [value]="item.id">
                    {{ item.name }}
                  </button>
                }
              </lk-dropdown-menu-group>
            }
          </lk-dropdown-menu-radio-group>
        </lk-dropdown-menu-content>
      </ng-template>

      <ng-template #effortMenu>
        <lk-dropdown-menu-content class="w-36">
          <lk-dropdown-menu-group>
            <lk-dropdown-menu-label>Effort</lk-dropdown-menu-label>
            <lk-dropdown-menu-radio-group [(value)]="effort">
              @for (item of efforts; track item.id) {
                <button lkDropdownMenuRadioItem [value]="item.id">
                  {{ item.name }}
                </button>
              }
            </lk-dropdown-menu-radio-group>
          </lk-dropdown-menu-group>
        </lk-dropdown-menu-content>
      </ng-template>
    </div>
  `,
})
export class ModelSelectorDemoComponent {
  protected readonly ArrowUpIcon = ArrowUpIcon;
  protected readonly ChevronDownIcon = ChevronDownIcon;
  protected readonly PlusIcon = PlusIcon;

  readonly providers: readonly ModelProviderGroup[] = [
    {
      name: 'OpenAI',
      models: [
        { id: 'gpt-5', name: 'GPT-5' },
        { id: 'gpt-5-mini', name: 'GPT-5 mini' },
      ],
    },
    {
      name: 'Anthropic',
      models: [
        { id: 'claude-sonnet-4-5', name: 'Claude Sonnet 4.5' },
        { id: 'claude-haiku-4-5', name: 'Claude Haiku 4.5' },
      ],
    },
  ];

  readonly efforts = [
    { id: 'low', name: 'Low' },
    { id: 'medium', name: 'Medium' },
    { id: 'high', name: 'High' },
  ] as const;

  readonly text = signal('');
  readonly model = signal<string | undefined>('gpt-5');
  readonly effort = signal<string | undefined>('medium');

  readonly canSend = computed(() => this.text().trim().length > 0);
  readonly currentModel = computed(() => {
    const all = this.providers.flatMap((p) => p.models);
    return all.find((m) => m.id === this.model()) ?? all[0];
  });
  readonly currentEffort = computed(
    () => this.efforts.find((e) => e.id === this.effort()) ?? this.efforts[1],
  );

  protected onTextInput(event: Event): void {
    this.text.set((event.target as HTMLTextAreaElement).value);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (this.canSend()) {
        this.text.set('');
      }
    }
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    if (!this.canSend()) return;
    this.text.set('');
  }
}
