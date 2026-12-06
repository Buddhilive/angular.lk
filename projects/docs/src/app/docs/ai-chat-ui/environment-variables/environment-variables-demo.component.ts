import { Component, signal } from '@angular/core';
import {
  LkEnvironmentVariable,
  LkEnvironmentVariables,
  LkEnvironmentVariablesContent,
  LkEnvironmentVariablesHeader,
  LkEnvironmentVariablesTitle,
  LkEnvironmentVariablesToggle,
} from 'lk';

@Component({
  selector: 'app-environment-variables-demo',
  imports: [
    LkEnvironmentVariables,
    LkEnvironmentVariablesHeader,
    LkEnvironmentVariablesTitle,
    LkEnvironmentVariablesToggle,
    LkEnvironmentVariablesContent,
    LkEnvironmentVariable,
  ],
  template: `
    <div class="w-full max-w-xl">
      <lk-environment-variables [(showValues)]="showValues">
        <lk-environment-variables-header>
          <lk-environment-variables-title>.env.local</lk-environment-variables-title>
          <button lkEnvironmentVariablesToggle></button>
        </lk-environment-variables-header>
        <lk-environment-variables-content>
          <lk-environment-variable name="GEMINI_API_KEY" value="demo_token_redacted_9f2a" />
          <lk-environment-variable name="AI_GATEWAY_URL" value="https://gateway.example.internal" />
          <lk-environment-variable name="LOG_LEVEL" value="info" />
        </lk-environment-variables-content>
      </lk-environment-variables>
    </div>
  `,
})
export class EnvironmentVariablesDemoComponent {
  readonly showValues = signal(false);
}
