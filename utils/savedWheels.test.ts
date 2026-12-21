import { describe, expect, it } from 'vitest';
import { MAX_SAVED_WHEELS, removeWheel, saveWheel, type SavedWheel } from './savedWheels';

let next = 0;
const newId = () => `w${++next}`;

describe('My wheels', () => {
  it('adds a new wheel on top, with its title and options', () => {
    const first = saveWheel([], { title: 'Film gecesi', options: ['Coco', 'Up'] }, 1, newId);
    expect(first.kind).toBe('added');
    const second = saveWheel(first.wheels, { title: 'Yemek', options: ['Döner', 'Mantı'] }, 2, newId);
    expect(second.kind).toBe('added');
    expect(second.wheels.map((w) => w.title)).toEqual(['Yemek', 'Film gecesi']);
    expect(second.wheels[1]!.options).toEqual(['Coco', 'Up']);
  });

  it('updates a wheel saved again under the same title, Turkish case aside, and moves it to the top', () => {
    const start = saveWheel([], { title: 'İzmir gezisi', options: ['A'] }, 1, newId).wheels;
    const two = saveWheel(start, { title: 'Yemek', options: ['Döner'] }, 2, newId).wheels;
    const again = saveWheel(two, { title: 'izmir gezisi', options: ['A', 'B'] }, 3, newId);
    expect(again.kind).toBe('updated');
    expect(again.wheels).toHaveLength(2);
    expect(again.wheels[0]).toMatchObject({ id: start[0]!.id, title: 'izmir gezisi', options: ['A', 'B'], savedAt: 3 });
  });

  it('keeps at most the limit, but still lets a saved wheel be updated when full', () => {
    let wheels: SavedWheel[] = [];
    for (let i = 0; i < MAX_SAVED_WHEELS; i++) wheels = saveWheel(wheels, { title: `Çark ${i}`, options: ['x'] }, i, newId).wheels;
    expect(saveWheel(wheels, { title: 'Bir tane daha', options: ['x'] }, 99, newId).kind).toBe('full');
    expect(saveWheel(wheels, { title: 'Çark 3', options: ['y'] }, 99, newId).kind).toBe('updated');
  });

  it('removes a wheel by id', () => {
    const wheels = saveWheel([], { title: 'Silinecek', options: ['x'] }, 1, newId).wheels;
    expect(removeWheel(wheels, wheels[0]!.id)).toEqual([]);
  });
});
