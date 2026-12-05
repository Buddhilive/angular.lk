import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkToastService } from '../../services/toast.service';
import { LkToaster } from './sonner';

describe('LkToaster', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders toasts, auto-dismisses after duration, pauses on hover, and supports swipe-to-dismiss', () => {
    @Component({
      imports: [LkToaster],
      template: `<lk-toaster position="bottom-right" />`,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    const service = TestBed.inject(LkToastService);
    service.dismiss();
    fixture.detectChanges();

    service.success('Event created', { duration: 3000 });
    fixture.detectChanges();

    const toastEl = fixture.nativeElement.querySelector('[data-slot="toast"]') as HTMLElement;
    expect(toastEl).toBeTruthy();
    expect(toastEl.getAttribute('role')).toBe('status');
    expect(toastEl.textContent).toContain('Event created');

    // Hover pauses timer
    const toasterEl = fixture.nativeElement.querySelector('[data-slot="toaster"]') as HTMLElement;
    toasterEl.dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(5000);
    fixture.detectChanges();
    expect(service.toasts()).toHaveLength(1);

    // Mouseleave resumes timer -> dismisses after 3000ms
    toasterEl.dispatchEvent(new MouseEvent('mouseleave'));
    vi.advanceTimersByTime(3000);
    fixture.detectChanges();
    expect(service.toasts()).toHaveLength(0);

    // Swipe-to-dismiss
    service.error('Network error', { duration: Infinity });
    fixture.detectChanges();
    const errToast = fixture.nativeElement.querySelector('[data-slot="toast"]') as HTMLElement;
    expect(errToast.getAttribute('role')).toBe('alert');

    errToast.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, clientX: 0 }));
    errToast.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: 120 }));
    errToast.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    fixture.detectChanges();
    expect(service.toasts()).toHaveLength(0);
  });
});
