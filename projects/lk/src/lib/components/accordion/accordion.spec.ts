import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkAccordion,
  LkAccordionContent,
  LkAccordionItem,
  LkAccordionTrigger,
  type AccordionType,
} from './accordion';

describe('LkAccordion', () => {
  it('supports single-open collapsible mode and closes previous item', () => {
    @Component({
      imports: [LkAccordion, LkAccordionItem, LkAccordionTrigger, LkAccordionContent],
      template: `
        <lk-accordion [type]="type()" [collapsible]="collapsible()" [(value)]="value">
          <lk-accordion-item value="item-1">
            <lk-accordion-trigger>First</lk-accordion-trigger>
            <lk-accordion-content>Content 1</lk-accordion-content>
          </lk-accordion-item>
          <lk-accordion-item value="item-2">
            <lk-accordion-trigger>Second</lk-accordion-trigger>
            <lk-accordion-content>Content 2</lk-accordion-content>
          </lk-accordion-item>
        </lk-accordion>
      `,
    })
    class Host {
      readonly type = signal<AccordionType>('single');
      readonly collapsible = signal(true);
      readonly value = signal<string | string[] | undefined>('item-1');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const details = Array.from(
      fixture.nativeElement.querySelectorAll('details'),
    ) as HTMLDetailsElement[];
    expect(details[0].open).toBe(true);
    expect(details[1].open).toBe(false);

    // Simulate opening second item
    details[1].open = true;
    details[1].dispatchEvent(new Event('toggle'));
    fixture.detectChanges();

    expect(fixture.componentInstance.value()).toBe('item-2');
    expect(details[0].open).toBe(false);
    expect(details[1].open).toBe(true);

    // Collapsible allows closing active item
    details[1].open = false;
    details[1].dispatchEvent(new Event('toggle'));
    fixture.detectChanges();

    expect(fixture.componentInstance.value()).toBeUndefined();
    expect(details[1].open).toBe(false);
  });

  it('supports multiple-open mode', () => {
    @Component({
      imports: [LkAccordion, LkAccordionItem, LkAccordionTrigger, LkAccordionContent],
      template: `
        <lk-accordion type="multiple" [(value)]="value">
          <lk-accordion-item value="a">
            <lk-accordion-trigger>A</lk-accordion-trigger>
            <lk-accordion-content>Body A</lk-accordion-content>
          </lk-accordion-item>
          <lk-accordion-item value="b">
            <lk-accordion-trigger>B</lk-accordion-trigger>
            <lk-accordion-content>Body B</lk-accordion-content>
          </lk-accordion-item>
        </lk-accordion>
      `,
    })
    class Host {
      readonly value = signal<string | string[] | undefined>(['a']);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const details = Array.from(
      fixture.nativeElement.querySelectorAll('details'),
    ) as HTMLDetailsElement[];
    expect(details[0].open).toBe(true);
    expect(details[1].open).toBe(false);

    details[1].open = true;
    details[1].dispatchEvent(new Event('toggle'));
    fixture.detectChanges();

    expect(fixture.componentInstance.value()).toEqual(['a', 'b']);
    expect(details[0].open).toBe(true);
    expect(details[1].open).toBe(true);
  });

  it('places <summary> as direct child of <details> and respects collapsible=false', () => {
    @Component({
      imports: [LkAccordion, LkAccordionItem, LkAccordionTrigger, LkAccordionContent],
      template: `
        <lk-accordion type="single" [collapsible]="false" [value]="'first'">
          <lk-accordion-item value="first">
            <lk-accordion-trigger>First Header</lk-accordion-trigger>
            <lk-accordion-content>First Body</lk-accordion-content>
          </lk-accordion-item>
        </lk-accordion>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const details = fixture.nativeElement.querySelector('details') as HTMLDetailsElement;
    expect(details.firstElementChild?.tagName).toBe('SUMMARY');

    const summary = details.firstElementChild as HTMLElement;
    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
    summary.dispatchEvent(clickEvent);
    fixture.detectChanges();
    expect(clickEvent.defaultPrevented).toBe(true);
    expect(details.open).toBe(true);
  });
});
