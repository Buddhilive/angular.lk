import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkSchemaDisplay,
  type SchemaParameter,
  type SchemaProperty,
} from './schema-display';

describe('LkSchemaDisplay', () => {
  it('renders HTTP method badge, route path, parameters, and nested properties', async () => {
    @Component({
      imports: [LkSchemaDisplay],
      template: `
        <lk-schema-display
          method="POST"
          path="/api/chat"
          description="Send a message"
          [parameters]="params"
          [requestBody]="reqBody"
        />
      `,
    })
    class Host {
      readonly params: SchemaParameter[] = [
        { name: 'stream', type: 'boolean', location: 'query', required: false },
      ];
      readonly reqBody: SchemaProperty[] = [
        { name: 'messages', type: 'Message[]', required: true, description: 'Conversation turns' },
      ];
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('POST');
    expect(root.textContent).toContain('/api/chat');
    expect(root.textContent).toContain('stream');
    expect(root.textContent).toContain('messages');
  });
});
