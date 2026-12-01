import type { GameState } from '../game/types';

export type Sel =
  | { k: 'tile'; id: number }
  | { k: 'town' }
  | { k: 'silo' }
  | { k: 'machine' }
  | { k: 'farmer' }
  | { k: 'cow'; index: number; sick: boolean }
  | { k: 'manager' }
  | { k: 'staff'; idx: number }
  | { k: 'room'; room: 'board' | 'marketing' | 'pr' }
  | null;

export interface SceneProps {
  s: GameState;
  sel: Sel;
  setSel: (x: Sel) => void;
}

export const isSel = (a: Sel, b: Sel) => JSON.stringify(a) === JSON.stringify(b);
