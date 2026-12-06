import { Component } from '@angular/core';
import {
  LkSchemaDisplay,
  type SchemaParameter,
  type SchemaProperty,
} from 'lk';

@Component({
  selector: 'app-schema-display-demo',
  imports: [LkSchemaDisplay],
  template: `
    <div class="w-full max-w-xl">
      <lk-schema-display
        method="POST"
        path="/api/v1/chat/completions"
        description="Stream assistant responses and tool call parts from the configured model."
        [parameters]="params"
        [requestBody]="requestBody"
        [responseBody]="responseBody"
      />
    </div>
  `,
})
export class SchemaDisplayDemoComponent {
  readonly params: SchemaParameter[] = [
    { name: 'stream', type: 'boolean', location: 'query', required: false, description: 'Enable SSE streaming' },
  ];
  readonly requestBody: SchemaProperty[] = [
    { name: 'model', type: 'string', required: true, description: 'Target model identifier' },
    {
      name: 'messages',
      type: 'ChatMessage[]',
      required: true,
      description: 'Ordered conversation turns',
      properties: [
        { name: 'role', type: '"user" | "assistant" | "system"', required: true },
        { name: 'content', type: 'string', required: true },
      ],
    },
  ];
  readonly responseBody: SchemaProperty[] = [
    { name: 'id', type: 'string', required: true },
    { name: 'usage', type: 'TokenUsage', required: false },
  ];
}
