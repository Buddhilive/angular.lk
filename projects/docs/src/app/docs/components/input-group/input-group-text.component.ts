import { Component } from '@angular/core';
import {
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupInput,
  LkInputGroupText,
  LkInputGroupTextarea,
} from 'lk';

@Component({
  selector: 'app-input-group-text',
  imports: [
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupInput,
    LkInputGroupText,
    LkInputGroupTextarea,
  ],
  template: `
    <div class="grid w-full max-w-sm gap-6">
      <lk-input-group>
        <lk-input-group-addon>
          <span lkInputGroupText>$</span>
        </lk-input-group-addon>
        <input lkInputGroupInput type="text" placeholder="0.00" aria-label="Amount in USD" />
        <lk-input-group-addon align="inline-end">
          <span lkInputGroupText>USD</span>
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group>
        <lk-input-group-addon>
          <span lkInputGroupText>https://</span>
        </lk-input-group-addon>
        <input lkInputGroupInput type="text" placeholder="example.com" class="pl-0.5!" aria-label="Domain" />
        <lk-input-group-addon align="inline-end">
          <span lkInputGroupText>.com</span>
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group>
        <input lkInputGroupInput type="text" placeholder="Enter your username" aria-label="Username" />
        <lk-input-group-addon align="inline-end">
          <span lkInputGroupText>&#64;company.com</span>
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group>
        <textarea lkInputGroupTextarea placeholder="Enter your message" aria-label="Message"></textarea>
        <lk-input-group-addon align="block-end">
          <span lkInputGroupText class="text-xs text-muted-foreground">120 characters left</span>
        </lk-input-group-addon>
      </lk-input-group>
    </div>
  `,
})
export class InputGroupTextComponent {}
