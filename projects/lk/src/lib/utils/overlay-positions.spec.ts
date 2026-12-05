import { buildConnectedPositions } from './overlay-positions';

describe('overlay-positions', () => {
  it('builds bottom-center primary and top-center fallback positions', () => {
    const positions = buildConnectedPositions('bottom', 'center', 6);
    expect(positions).toHaveLength(2);
    expect(positions[0]).toEqual({
      originX: 'center',
      originY: 'bottom',
      overlayX: 'center',
      overlayY: 'top',
      offsetY: 6,
    });
    expect(positions[1]).toEqual({
      originX: 'center',
      originY: 'top',
      overlayX: 'center',
      overlayY: 'bottom',
      offsetY: -6,
    });
  });

  it('builds right-start primary and left-start fallback positions', () => {
    const positions = buildConnectedPositions('right', 'start', 8);
    expect(positions[0]).toEqual({
      originX: 'end',
      originY: 'top',
      overlayX: 'start',
      overlayY: 'top',
      offsetX: 8,
    });
    expect(positions[1]).toEqual({
      originX: 'start',
      originY: 'top',
      overlayX: 'end',
      overlayY: 'top',
      offsetX: -8,
    });
  });
});
