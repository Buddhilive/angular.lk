import { booleanAttribute, Component, computed, Directive, forwardRef, inject, InjectionToken, input, model } from '@angular/core';
import { ChevronDownIcon, LucideAngularModule } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { LkCollapsible, LkCollapsibleContent, LkCollapsibleTrigger } from '../collapsible';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface SchemaParameter {
  readonly name: string;
  readonly type: string;
  readonly required?: boolean;
  readonly description?: string;
  readonly location?: 'path' | 'query' | 'header';
}

export interface SchemaProperty {
  readonly name: string;
  readonly type: string;
  readonly required?: boolean;
  readonly description?: string;
  readonly properties?: readonly SchemaProperty[];
}

export interface LkSchemaDisplayContext {
  readonly method: () => HttpMethod;
  readonly path: () => string;
  readonly description: () => string | undefined;
  readonly parameters: () => readonly SchemaParameter[];
  readonly requestBody: () => readonly SchemaProperty[];
  readonly responseBody: () => readonly SchemaProperty[];
}

export const LK_SCHEMA_DISPLAY_CONTEXT = new InjectionToken<LkSchemaDisplayContext>(
  'LK_SCHEMA_DISPLAY_CONTEXT',
);

const METHOD_BADGE_COLORS: Record<HttpMethod, string> = {
  GET: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  POST: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
  PUT: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  PATCH: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
  DELETE: 'bg-destructive/15 text-destructive border-destructive/30',
};

/**
 * Structured API schema and endpoint documentation card for REST routes and JSON payloads.
 */
@Component({
  selector: 'lk-schema-display',
  imports: [
    forwardRef(() => LkSchemaDisplayHeader),
    forwardRef(() => LkSchemaDisplayMethod),
    forwardRef(() => LkSchemaDisplayPath),
    forwardRef(() => LkSchemaDisplayDescription),
    forwardRef(() => LkSchemaDisplayContent),
    forwardRef(() => LkSchemaDisplayParameters),
    forwardRef(() => LkSchemaDisplayParameter),
    forwardRef(() => LkSchemaDisplayRequest),
    forwardRef(() => LkSchemaDisplayResponse),
    forwardRef(() => LkSchemaDisplayProperty),
  ],
  providers: [
    {
      provide: LK_SCHEMA_DISPLAY_CONTEXT,
      useFactory: () => inject(LkSchemaDisplay).context,
    },
  ],
  host: {
    'data-slot': 'schema-display',
    '[class]': 'hostClass()',
  },
  template: `
    <ng-content>
      <lk-schema-display-header>
        <div class="flex flex-wrap items-center gap-2.5">
          <lk-schema-display-method />
          <lk-schema-display-path />
        </div>
        @if (description()) {
          <lk-schema-display-description />
        }
      </lk-schema-display-header>
      <lk-schema-display-content>
        @if (parameters().length > 0) {
          <lk-schema-display-parameters>
            @for (param of parameters(); track param.name) {
              <lk-schema-display-parameter
                [name]="param.name"
                [type]="param.type"
                [required]="!!param.required"
                [location]="param.location"
                [description]="param.description ?? ''"
              />
            }
          </lk-schema-display-parameters>
        }
        @if (requestBody().length > 0) {
          <lk-schema-display-request>
            @for (prop of requestBody(); track prop.name) {
              <lk-schema-display-property
                [name]="prop.name"
                [type]="prop.type"
                [required]="!!prop.required"
                [description]="prop.description ?? ''"
                [properties]="prop.properties ?? []"
              />
            }
          </lk-schema-display-request>
        }
        @if (responseBody().length > 0) {
          <lk-schema-display-response>
            @for (prop of responseBody(); track prop.name) {
              <lk-schema-display-property
                [name]="prop.name"
                [type]="prop.type"
                [required]="!!prop.required"
                [description]="prop.description ?? ''"
                [properties]="prop.properties ?? []"
              />
            }
          </lk-schema-display-response>
        }
      </lk-schema-display-content>
    </ng-content>
  `,
})
export class LkSchemaDisplay {
  readonly method = input<HttpMethod>('GET');
  readonly path = input<string>('');
  readonly description = input<string | undefined>(undefined);
  readonly parameters = input<readonly SchemaParameter[]>([]);
  readonly requestBody = input<readonly SchemaProperty[]>([]);
  readonly responseBody = input<readonly SchemaProperty[]>([]);
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'block w-full overflow-hidden rounded-lg border border-border bg-card text-card-foreground',
      this.class(),
    ),
  );

  readonly context: LkSchemaDisplayContext = {
    method: () => this.method(),
    path: () => this.path(),
    description: () => this.description(),
    parameters: () => this.parameters(),
    requestBody: () => this.requestBody(),
    responseBody: () => this.responseBody(),
  };
}

@Directive({
  selector: 'lk-schema-display-header, [lkSchemaDisplayHeader]',
  host: {
    'data-slot': 'schema-display-header',
    '[class]': 'hostClass()',
  },
})
export class LkSchemaDisplayHeader {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('block space-y-1.5 border-b border-border bg-muted/35 px-4 py-3', this.class()),
  );
}

@Component({
  selector: 'lk-schema-display-method',
  host: {
    'data-slot': 'schema-display-method',
    '[class]': 'hostClass()',
  },
  template: `<ng-content>{{ resolvedMethod() }}</ng-content>`,
})
export class LkSchemaDisplayMethod {
  private readonly ctx = inject(LK_SCHEMA_DISPLAY_CONTEXT, { optional: true });
  readonly method = input<HttpMethod | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly resolvedMethod = computed(
    () => this.method() ?? this.ctx?.method() ?? 'GET',
  );

  protected readonly hostClass = computed(() =>
    cn(
      'inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide',
      METHOD_BADGE_COLORS[this.resolvedMethod()],
      this.class(),
    ),
  );
}

@Component({
  selector: 'lk-schema-display-path',
  host: {
    'data-slot': 'schema-display-path',
    '[class]': 'hostClass()',
  },
  template: `<ng-content>{{ ctx?.path() }}</ng-content>`,
})
export class LkSchemaDisplayPath {
  protected readonly ctx = inject(LK_SCHEMA_DISPLAY_CONTEXT, { optional: true });
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('font-mono text-sm font-medium text-foreground', this.class()),
  );
}

@Component({
  selector: 'lk-schema-display-description',
  host: {
    'data-slot': 'schema-display-description',
    '[class]': 'hostClass()',
  },
  template: `<ng-content>{{ ctx?.description() }}</ng-content>`,
})
export class LkSchemaDisplayDescription {
  protected readonly ctx = inject(LK_SCHEMA_DISPLAY_CONTEXT, { optional: true });
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('block text-xs leading-relaxed text-muted-foreground', this.class()),
  );
}

@Directive({
  selector: 'lk-schema-display-content, [lkSchemaDisplayContent]',
  host: {
    'data-slot': 'schema-display-content',
    '[class]': 'hostClass()',
  },
})
export class LkSchemaDisplayContent {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('block divide-y divide-border', this.class()));
}

@Component({
  selector: 'lk-schema-display-parameters',
  imports: [LkCollapsible, LkCollapsibleTrigger, LkCollapsibleContent, LucideAngularModule],
  host: {
    'data-slot': 'schema-display-parameters',
    class: 'block',
  },
  template: `
    <lk-collapsible [(open)]="open">
      <div
        lkCollapsibleTrigger
        class="flex cursor-pointer items-center justify-between px-4 py-2.5 text-xs font-medium text-foreground hover:bg-muted/30"
      >
        <span>Parameters</span>
        <lucide-icon
          [img]="ChevronDownIcon"
          class="size-3.5 text-muted-foreground transition-transform duration-200"
          [class.rotate-180]="open()"
          aria-hidden="true"
        />
      </div>
      <lk-collapsible-content>
        <div class="divide-y divide-border/60 border-t border-border/60 px-4 py-1">
          <ng-content />
        </div>
      </lk-collapsible-content>
    </lk-collapsible>
  `,
})
export class LkSchemaDisplayParameters {
  protected readonly ChevronDownIcon = ChevronDownIcon;
  readonly open = model(true);
}

@Component({
  selector: 'lk-schema-display-parameter',
  host: {
    'data-slot': 'schema-display-parameter',
    '[class]': 'hostClass()',
  },
  template: `
    <div class="flex flex-wrap items-center gap-2">
      <code class="font-mono text-xs font-semibold text-foreground">{{ name() }}</code>
      <span class="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
        {{ type() }}
      </span>
      @if (location()) {
        <span class="text-[11px] text-muted-foreground">in {{ location() }}</span>
      }
      @if (required()) {
        <span class="text-[11px] font-medium text-destructive">required</span>
      }
    </div>
    @if (description()) {
      <p class="mt-1 text-xs text-muted-foreground">{{ description() }}</p>
    }
    <ng-content />
  `,
})
export class LkSchemaDisplayParameter {
  readonly name = input.required<string>();
  readonly type = input.required<string>();
  readonly required = input(false, { transform: booleanAttribute });
  readonly location = input<'path' | 'query' | 'header' | undefined>(undefined);
  readonly description = input<string>('');
  readonly class = input<string>('');

  protected readonly hostClass = computed(() => cn('block py-2.5', this.class()));
}

@Component({
  selector: 'lk-schema-display-request',
  imports: [LkCollapsible, LkCollapsibleTrigger, LkCollapsibleContent, LucideAngularModule],
  host: {
    'data-slot': 'schema-display-request',
    class: 'block',
  },
  template: `
    <lk-collapsible [(open)]="open">
      <div
        lkCollapsibleTrigger
        class="flex cursor-pointer items-center justify-between px-4 py-2.5 text-xs font-medium text-foreground hover:bg-muted/30"
      >
        <span>Request Body</span>
        <lucide-icon
          [img]="ChevronDownIcon"
          class="size-3.5 text-muted-foreground transition-transform duration-200"
          [class.rotate-180]="open()"
          aria-hidden="true"
        />
      </div>
      <lk-collapsible-content>
        <div class="divide-y divide-border/60 border-t border-border/60 px-4 py-1">
          <ng-content />
        </div>
      </lk-collapsible-content>
    </lk-collapsible>
  `,
})
export class LkSchemaDisplayRequest {
  protected readonly ChevronDownIcon = ChevronDownIcon;
  readonly open = model(true);
}

@Component({
  selector: 'lk-schema-display-response',
  imports: [LkCollapsible, LkCollapsibleTrigger, LkCollapsibleContent, LucideAngularModule],
  host: {
    'data-slot': 'schema-display-response',
    class: 'block',
  },
  template: `
    <lk-collapsible [(open)]="open">
      <div
        lkCollapsibleTrigger
        class="flex cursor-pointer items-center justify-between px-4 py-2.5 text-xs font-medium text-foreground hover:bg-muted/30"
      >
        <span>Response Schema</span>
        <lucide-icon
          [img]="ChevronDownIcon"
          class="size-3.5 text-muted-foreground transition-transform duration-200"
          [class.rotate-180]="open()"
          aria-hidden="true"
        />
      </div>
      <lk-collapsible-content>
        <div class="divide-y divide-border/60 border-t border-border/60 px-4 py-1">
          <ng-content />
        </div>
      </lk-collapsible-content>
    </lk-collapsible>
  `,
})
export class LkSchemaDisplayResponse {
  protected readonly ChevronDownIcon = ChevronDownIcon;
  readonly open = model(true);
}

@Component({
  selector: 'lk-schema-display-property',
  host: {
    'data-slot': 'schema-display-property',
    '[class]': 'hostClass()',
  },
  template: `
    <div class="flex flex-wrap items-center gap-2">
      <code class="font-mono text-xs font-semibold text-foreground">{{ name() }}</code>
      <span class="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
        {{ type() }}
      </span>
      @if (required()) {
        <span class="text-[11px] font-medium text-destructive">required</span>
      }
    </div>
    @if (description()) {
      <p class="mt-1 text-xs text-muted-foreground">{{ description() }}</p>
    }
    @if (properties().length > 0) {
      <div class="mt-2 space-y-1 border-l border-border pl-3">
        @for (child of properties(); track child.name) {
          <lk-schema-display-property
            [name]="child.name"
            [type]="child.type"
            [required]="!!child.required"
            [description]="child.description ?? ''"
            [properties]="child.properties ?? []"
          />
        }
      </div>
    }
    <ng-content />
  `,
})
export class LkSchemaDisplayProperty {
  readonly name = input.required<string>();
  readonly type = input.required<string>();
  readonly required = input(false, { transform: booleanAttribute });
  readonly description = input<string>('');
  readonly properties = input<readonly SchemaProperty[]>([]);
  readonly class = input<string>('');

  protected readonly hostClass = computed(() => cn('block py-2', this.class()));
}

@Component({
  selector: 'lk-schema-display-example',
  host: {
    'data-slot': 'schema-display-example',
    '[class]': 'hostClass()',
  },
  template: `
    @if (label()) {
      <div class="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {{ label() }}
      </div>
    }
    <pre class="overflow-x-auto rounded-md border border-border bg-muted/40 p-3 font-mono text-xs text-foreground"><code><ng-content /></code></pre>
  `,
})
export class LkSchemaDisplayExample {
  readonly label = input<string>('Example');
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('block p-4', this.class()));
}
