import {
  MENU_INDICATOR_ITEM_CLASSES,
  MENU_SEPARATOR_CLASSES,
  MENU_SHORTCUT_CLASSES,
  menuContentVariants,
  menuItemVariants,
  menuLabelVariants,
  menuSubTriggerVariants,
} from './menu-variants';

describe('menu-variants', () => {
  it('computes menuContentVariants classes', () => {
    const classes = menuContentVariants();
    expect(classes).toContain('bg-popover');
    expect(classes).toContain('text-popover-foreground');
    expect(classes).toContain('z-50');
  });

  it('computes menuItemVariants for default, destructive, and inset options', () => {
    expect(menuItemVariants()).toContain('px-2');
    expect(menuItemVariants({ variant: 'destructive' })).toContain('text-destructive');
    expect(menuItemVariants({ inset: true })).toContain('pl-8');
    expect(menuItemVariants({ inset: false })).not.toContain('pl-8');
  });

  it('computes menuSubTriggerVariants and menuLabelVariants with inset', () => {
    expect(menuSubTriggerVariants({ inset: true })).toContain('pl-8');
    expect(menuSubTriggerVariants({ inset: false })).not.toContain('pl-8');
    expect(menuLabelVariants({ inset: true })).toContain('pl-8');
    expect(menuLabelVariants({ inset: false })).not.toContain('pl-8');
  });

  it('exports shared menu indicator, separator, and shortcut class constants', () => {
    expect(MENU_INDICATOR_ITEM_CLASSES).toContain('pl-8');
    expect(MENU_SEPARATOR_CLASSES).toContain('bg-border');
    expect(MENU_SHORTCUT_CLASSES).toContain('text-muted-foreground');
  });
});
