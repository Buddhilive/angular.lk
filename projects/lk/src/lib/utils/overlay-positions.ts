import { type ConnectedPosition } from '@angular/cdk/overlay';

export type OverlaySide = 'top' | 'right' | 'bottom' | 'left';
export type OverlayAlign = 'start' | 'center' | 'end';

const OPPOSITE_SIDE: Record<OverlaySide, OverlaySide> = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
};

function buildSinglePosition(
  side: OverlaySide,
  align: OverlayAlign,
  sideOffset: number,
): ConnectedPosition {
  if (side === 'top' || side === 'bottom') {
    const originX = align;
    const overlayX = align;
    return {
      originX,
      originY: side === 'top' ? 'top' : 'bottom',
      overlayX,
      overlayY: side === 'top' ? 'bottom' : 'top',
      offsetY: side === 'top' ? -sideOffset : sideOffset,
    };
  }

  const originY = align === 'start' ? 'top' : align === 'end' ? 'bottom' : 'center';
  const overlayY = originY;
  return {
    originX: side === 'left' ? 'start' : 'end',
    originY,
    overlayX: side === 'left' ? 'end' : 'start',
    overlayY,
    offsetX: side === 'left' ? -sideOffset : sideOffset,
  };
}

/**
 * Builds primary and collision-flipped `@angular/cdk/overlay` `ConnectedPosition[]`
 * from Shadcn-style `side`, `align`, and `sideOffset` inputs.
 */
export function buildConnectedPositions(
  side: OverlaySide = 'bottom',
  align: OverlayAlign = 'center',
  sideOffset = 4,
): ConnectedPosition[] {
  const opposite = OPPOSITE_SIDE[side];
  return [
    buildSinglePosition(side, align, sideOffset),
    buildSinglePosition(opposite, align, sideOffset),
  ];
}
