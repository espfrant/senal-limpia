import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { formatRelativeDateEs, getIsoWeekInfo, pickWeeklyItem } from '../src/lib/weekly.ts';

describe('weekly engine', () => {
  it('computes ISO week and editionId deterministically', () => {
    const info = getIsoWeekInfo(new Date('2026-12-13T18:00:00Z'));
    assert.equal(info.isoYear, 2026);
    assert.equal(info.isoWeek, 50);
    assert.equal(info.editionId, '2026-W50');
    assert.equal(info.weekStartIso, '2026-12-07T00:00:00.000Z');
    assert.equal(info.nextRotationIso, '2026-12-14T07:00:00.000Z');
    assert.equal(info.formattedRangeEs, '7 – 13 dic 2026');
  });

  it('rotates weekIndex monotonically across ISO year boundary', () => {
    const lastWeek2026 = getIsoWeekInfo(new Date('2026-12-28T12:00:00Z')); // 2026-W53
    const firstWeek2027 = getIsoWeekInfo(new Date('2027-01-04T12:00:00Z')); // 2027-W01
    assert.equal(lastWeek2026.editionId, '2026-W53');
    assert.equal(firstWeek2027.editionId, '2027-W01');
    assert.equal(firstWeek2027.weekIndex - lastWeek2026.weekIndex, 1);
  });

  it('picks items cyclically without out-of-bounds errors', () => {
    const pool = ['a', 'b', 'c'] as const;
    assert.equal(pickWeeklyItem(pool, 0), 'a');
    assert.equal(pickWeeklyItem(pool, 1), 'b');
    assert.equal(pickWeeklyItem(pool, 3), 'a');
    assert.equal(pickWeeklyItem(pool, -1), 'c');
    assert.equal(pickWeeklyItem(pool, 1, 2), 'a');
  });

  it('formats relative dates in Spanish', () => {
    const now = new Date('2026-12-13T18:00:00Z');
    assert.equal(formatRelativeDateEs('2026-12-13T10:00:00Z', now), 'hoy');
    assert.equal(formatRelativeDateEs('2026-12-12T10:00:00Z', now), 'ayer');
    assert.equal(formatRelativeDateEs('2026-12-10T10:00:00Z', now), 'hace 3 días');
  });
});
