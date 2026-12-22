import { expect, it } from 'vitest';
import { MOVES, judge } from './rps';

it('rock beats scissors, scissors beat paper, paper beats rock', () => {
  expect(MOVES.map((mine) => MOVES.map((other) => judge(mine, other)))).toEqual([
    ['draw', 'lose', 'win'],
    ['win', 'draw', 'lose'],
    ['lose', 'win', 'draw'],
  ]);
});
