import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkCommand,
  LkCommandDialog,
  LkCommandEmpty,
  LkCommandGroup,
  LkCommandInput,
  LkCommandItem,
  LkCommandList,
  LkCommandSeparator,
  LkCommandShortcut,
} from './command';

describe('LkCommand', () => {
  it('filters items, hides empty groups, shows empty state, and activates item via keyboard', async () => {
    const selected: string[] = [];

    @Component({
      imports: [
        LkCommand,
        LkCommandInput,
        LkCommandList,
        LkCommandEmpty,
        LkCommandGroup,
        LkCommandItem,
        LkCommandSeparator,
        LkCommandShortcut,
      ],
      template: `
        <lk-command>
          <lk-command-input placeholder="Search..." />
          <lk-command-list>
            <lk-command-empty>No commands found.</lk-command-empty>
            <lk-command-group heading="Suggestions">
              <lk-command-item value="calendar" (select)="onSelect($event)">Calendar</lk-command-item>
              <lk-command-item value="search" (select)="onSelect($event)">Search Emoji</lk-command-item>
            </lk-command-group>
            <lk-command-separator />
            <lk-command-group heading="Settings">
              <lk-command-item value="profile" (select)="onSelect($event)">
                Profile
                <lk-command-shortcut>⌘P</lk-command-shortcut>
              </lk-command-item>
            </lk-command-group>
          </lk-command-list>
        </lk-command>
      `,
    })
    class Host {
      onSelect(val: string) {
        selected.push(val);
      }
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const wrapper = root.querySelector('[data-slot="command-input-wrapper"]') as HTMLElement;
    expect(wrapper.className).not.toContain('focus-within:ring-2');
    const input = root.querySelector('input[data-slot="command-input"]') as HTMLInputElement;
    const groups = Array.from(root.querySelectorAll('[data-slot="command-group"]')) as HTMLElement[];
    const empty = root.querySelector('[data-slot="command-empty"]') as HTMLElement;

    // Filter to "profile" -> first group hides, second remains visible
    input.value = 'profile';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(groups[0].hidden).toBe(true);
    expect(groups[1].hidden).toBe(false);
    expect(empty.hidden).toBe(true);

    // Enter triggers active visible item
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await fixture.whenStable();
    expect(selected).toEqual(['profile']);

    // Filter to non-existent -> empty state shows
    input.value = 'zzzz';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(empty.hidden).toBe(false);
  });

  it('toggles LkCommandDialog on Cmd+K / Ctrl+K', async () => {
    const proto = HTMLDialogElement.prototype as HTMLDialogElement & {
      showModal?: () => void;
      close?: () => void;
    };
    proto.showModal ??= function () {
      this.setAttribute('open', '');
    };
    proto.close ??= function () {
      this.removeAttribute('open');
      this.dispatchEvent(new Event('close'));
    };

    @Component({
      imports: [LkCommandDialog, LkCommandInput, LkCommandList, LkCommandItem],
      template: `
        <lk-command-dialog [(open)]="open">
          <lk-command-input />
          <lk-command-list>
            <lk-command-item value="billing">Billing</lk-command-item>
          </lk-command-list>
        </lk-command-dialog>
      `,
    })
    class Host {
      readonly open = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }),
    );
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(true);

    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true }),
    );
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(false);
  });

  it('tracks wrapped LkCommandItem children inside LkCommandGroup via DI registration', async () => {
    @Component({
      selector: 'app-wrapped-item',
      imports: [LkCommandItem],
      template: `<lk-command-item [value]="value()">{{ value() }}</lk-command-item>`,
    })
    class WrappedItem {
      readonly value = signal('gemini-pro');
    }

    @Component({
      imports: [LkCommand, LkCommandInput, LkCommandList, LkCommandGroup, WrappedItem],
      template: `
        <lk-command>
          <lk-command-input />
          <lk-command-list>
            <lk-command-group heading="Models">
              <app-wrapped-item />
            </lk-command-group>
          </lk-command-list>
        </lk-command>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('[data-slot="command-group"]') as HTMLElement;
    expect(group.hidden).toBe(false);

    const input = fixture.nativeElement.querySelector('input[data-slot="command-input"]') as HTMLInputElement;
    input.value = 'nomatch';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(group.hidden).toBe(true);
  });
});
