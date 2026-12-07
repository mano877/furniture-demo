import type { Product } from '../data/catalog';

export interface FitResult {
  /** Inches left over on the wall. Negative when it is too wide. */
  spare: number;
  wall: 'fits' | 'tight' | 'no';
  door: 'fits' | 'no' | 'unknown';
}

/** Under this much total slack, a piece technically fits but will look squeezed. */
const TIGHT = 6;
/** Room needed for hands and wrapping when carrying through a doorway. */
const DOOR_MARGIN = 1;

/**
 * Compares a piece with a wall and, optionally, a doorway.
 * Through a door, a piece can be carried on its side, so its smallest face side is what counts.
 */
export function checkFit({ w, d, h }: Product['size'], wall: number, door?: number): FitResult {
  const spare = wall - w;
  return {
    spare,
    wall: spare < 0 ? 'no' : spare < TIGHT ? 'tight' : 'fits',
    door: !door ? 'unknown' : Math.min(w, d, h) + DOOR_MARGIN <= door ? 'fits' : 'no',
  };
}
