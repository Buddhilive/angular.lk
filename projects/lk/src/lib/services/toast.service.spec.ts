import { TestBed } from '@angular/core/testing';
import { LkToastService } from './toast.service';

describe('LkToastService', () => {
  let service: LkToastService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LkToastService);
    service.dismiss();
  });

  it('creates, updates, and dismisses toasts across variants', () => {
    const id1 = service.success('Saved', { description: 'Profile updated.' });
    const id2 = service.error('Failed');

    expect(service.toasts()).toHaveLength(2);
    expect(service.toasts()[0].type).toBe('success');
    expect(service.toasts()[1].type).toBe('error');

    service.dismiss(id1);
    expect(service.toasts().map((t) => t.id)).toEqual([id2]);

    service.dismiss();
    expect(service.toasts()).toHaveLength(0);
  });

  it('persists toasts with action/cancel buttons by default (WCAG 2.2.1)', () => {
    service.toast('Archived', {
      action: { label: 'Undo', onClick: () => {} },
    });
    expect(service.toasts()[0].duration).toBe(Infinity);
  });

  it('transitions loading toast in-place on promise resolve and reject', async () => {
    await service.promise(Promise.resolve('42'), {
      loading: 'Saving...',
      success: (res) => `Saved #${res}`,
      error: 'Error',
    });

    expect(service.toasts()).toHaveLength(1);
    expect(service.toasts()[0].type).toBe('success');
    expect(service.toasts()[0].title).toBe('Saved #42');

    service.dismiss();

    await expect(
      service.promise(Promise.reject(new Error('boom')), {
        loading: 'Saving...',
        success: 'Done',
        error: 'Failed to save',
      }),
    ).rejects.toThrow('boom');

    expect(service.toasts()).toHaveLength(1);
    expect(service.toasts()[0].type).toBe('error');
    expect(service.toasts()[0].title).toBe('Failed to save');
  });
});
