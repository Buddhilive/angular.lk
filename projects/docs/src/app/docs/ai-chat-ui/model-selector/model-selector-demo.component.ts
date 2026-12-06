import { Component, computed, signal } from '@angular/core';
import { CheckIcon, ChevronDownIcon, LucideAngularModule } from 'lucide-angular';
import {
  LkModelSelector,
  LkModelSelectorContent,
  LkModelSelectorEmpty,
  LkModelSelectorGroup,
  LkModelSelectorInput,
  LkModelSelectorItem,
  LkModelSelectorList,
  LkModelSelectorLogo,
  LkModelSelectorName,
  LkModelSelectorTrigger,
} from 'lk';

interface ModelOption {
  readonly id: string;
  readonly name: string;
  readonly provider: 'google' | 'anthropic' | 'openai';
  readonly group: string;
}

@Component({
  selector: 'app-model-selector-demo',
  imports: [
    LucideAngularModule,
    LkModelSelector,
    LkModelSelectorTrigger,
    LkModelSelectorContent,
    LkModelSelectorInput,
    LkModelSelectorList,
    LkModelSelectorEmpty,
    LkModelSelectorGroup,
    LkModelSelectorItem,
    LkModelSelectorLogo,
    LkModelSelectorName,
  ],
  template: `
    <lk-model-selector [(open)]="open">
      <button lkModelSelectorTrigger class="gap-2">
        <lk-model-selector-logo [provider]="activeModel().provider" />
        <span>{{ activeModel().name }}</span>
        <lucide-icon [img]="ChevronDownIcon" class="size-3.5 opacity-60" aria-hidden="true" />
      </button>
      <lk-model-selector-content title="Select AI Model">
        <lk-model-selector-input placeholder="Search models..." />
        <lk-model-selector-list>
          <lk-model-selector-empty />
          <lk-model-selector-group heading="Available Models">
            @for (m of models; track m.id) {
              <lk-model-selector-item [value]="m.id" (select)="selectModel(m.id)">
                <lk-model-selector-logo [provider]="m.provider" />
                <lk-model-selector-name>{{ m.name }}</lk-model-selector-name>
                @if (selectedId() === m.id) {
                  <lucide-icon [img]="CheckIcon" class="size-3.5 text-primary" aria-hidden="true" />
                }
              </lk-model-selector-item>
            }
          </lk-model-selector-group>
        </lk-model-selector-list>
      </lk-model-selector-content>
    </lk-model-selector>
  `,
})
export class ModelSelectorDemoComponent {
  protected readonly CheckIcon = CheckIcon;
  protected readonly ChevronDownIcon = ChevronDownIcon;
  readonly open = signal(false);
  readonly selectedId = signal('gemini-2.5-pro');

  readonly models: ModelOption[] = [
    { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro', provider: 'google', group: 'Google' },
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', provider: 'google', group: 'Google' },
    { id: 'claude-sonnet-4', name: 'Claude Sonnet 4', provider: 'anthropic', group: 'Anthropic' },
    { id: 'gpt-4o', name: 'GPT-4o', provider: 'openai', group: 'OpenAI' },
  ];

  readonly activeModel = computed(
    () => this.models.find((m) => m.id === this.selectedId()) ?? this.models[0],
  );

  protected selectModel(id: string): void {
    this.selectedId.set(id);
    this.open.set(false);
  }
}
