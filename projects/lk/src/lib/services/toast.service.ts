import { Injectable, signal } from '@angular/core';

export type ToastType = 'default' | 'success' | 'info' | 'warning' | 'error' | 'loading';

export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export interface ToastAction {
  readonly label: string;
  readonly onClick: (event: MouseEvent) => void;
}

export interface ToastOptions {
  readonly id?: string;
  readonly description?: string;
  readonly duration?: number;
  readonly dismissible?: boolean;
  readonly action?: ToastAction;
  readonly cancel?: ToastAction;
}

export interface ToastPromiseMessages<T> {
  readonly loading: string;
  readonly success: string | ((data: T) => string);
  readonly error: string | ((error: unknown) => string);
  readonly description?: string;
}

export interface ToastItem {
  readonly id: string;
  readonly type: ToastType;
  readonly title: string;
  readonly description?: string;
  readonly duration: number;
  readonly dismissible: boolean;
  readonly action?: ToastAction;
  readonly cancel?: ToastAction;
  readonly createdAt: number;
}

let nextToastId = 0;

/**
 * Signal-backed toast notification store powering `LkToaster` (`lk-toaster`).
 */
@Injectable({ providedIn: 'root' })
export class LkToastService {
  private readonly _toasts = signal<readonly ToastItem[]>([]);
  readonly toasts = this._toasts.asReadonly();

  toast(title: string, options?: ToastOptions): string {
    return this.upsert('default', title, options);
  }

  success(title: string, options?: ToastOptions): string {
    return this.upsert('success', title, options);
  }

  info(title: string, options?: ToastOptions): string {
    return this.upsert('info', title, options);
  }

  warning(title: string, options?: ToastOptions): string {
    return this.upsert('warning', title, options);
  }

  error(title: string, options?: ToastOptions): string {
    return this.upsert('error', title, options);
  }

  loading(title: string, options?: ToastOptions): string {
    return this.upsert('loading', title, { duration: Infinity, ...options });
  }

  promise<T>(
    target: Promise<T> | (() => Promise<T>),
    messages: ToastPromiseMessages<T>,
    options?: ToastOptions,
  ): Promise<T> {
    const id = this.loading(messages.loading, {
      ...options,
      description: messages.description ?? options?.description,
    });

    const p = typeof target === 'function' ? target() : target;
    return p.then(
      (data) => {
        const title =
          typeof messages.success === 'function' ? messages.success(data) : messages.success;
        this.success(title, { ...options, id });
        return data;
      },
      (err) => {
        const title =
          typeof messages.error === 'function' ? messages.error(err) : messages.error;
        this.error(title, { ...options, id });
        throw err;
      },
    );
  }

  dismiss(id?: string): void {
    if (!id) {
      this._toasts.set([]);
      return;
    }
    this._toasts.update((list) => list.filter((t) => t.id !== id));
  }

  private upsert(type: ToastType, title: string, options?: ToastOptions): string {
    const id = options?.id ?? `lk-toast-${++nextToastId}`;
    const hasInteractiveAction = Boolean(options?.action || options?.cancel);
    const defaultDuration = type === 'loading' || hasInteractiveAction ? Infinity : 5000;
    const item: ToastItem = {
      id,
      type,
      title,
      description: options?.description,
      duration: options?.duration ?? defaultDuration,
      dismissible: options?.dismissible ?? true,
      action: options?.action,
      cancel: options?.cancel,
      createdAt: Date.now(),
    };

    this._toasts.update((list) => {
      const idx = list.findIndex((t) => t.id === id);
      if (idx === -1) return [...list, item];
      const next = [...list];
      next[idx] = item;
      return next;
    });

    return id;
  }
}
