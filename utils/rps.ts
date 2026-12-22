export const MOVES = ['rock', 'paper', 'scissors'] as const;
export type Move = (typeof MOVES)[number];
export type Round = 'win' | 'lose' | 'draw';

/** Each move beats the one before it in MOVES: paper beats rock, scissors beat paper, rock beats scissors. */
export function judge(mine: Move, other: Move): Round {
  const ahead = (MOVES.indexOf(mine) - MOVES.indexOf(other) + MOVES.length) % MOVES.length;
  return ahead === 0 ? 'draw' : ahead === 1 ? 'win' : 'lose';
}
