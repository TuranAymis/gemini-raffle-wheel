import { addOptions } from './options';

/** What a change to the list can be taken back from. */
export type Undo =
  | { kind: 'clear'; names: string[] }
  | { kind: 'remove'; name: string; index: number };

/**
 * The list with the change taken back. Names added in the meantime are kept, nothing appears twice and the list
 * never grows past its limit.
 */
export function applyUndo(current: readonly string[], undo: Undo): string[] {
  if (undo.kind === 'clear') return addOptions(undo.names, current).list;
  if (addOptions(current, [undo.name]).added === 0) return [...current];
  return [...current.slice(0, undo.index), undo.name, ...current.slice(undo.index)];
}
