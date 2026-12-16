import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveRange } from './range.ts';

const text = (...locs: string[]) => {
  const set = new Set(locs);
  return (loc: string) => set.has(loc);
};

test('1 つの箇所', () => {
  assert.deepEqual(resolveRange('1.5', text('1.4', '1.5')), ['1.5', '1.5']);
});

test('範囲', () => {
  assert.deepEqual(resolveRange('4.765-4.803', text('4.765', '4.803')), ['4.765', '4.803']);
});

test('終わりの上位の番号を省いた範囲', () => {
  assert.deepEqual(resolveRange('4.765-803', text('4.765', '4.803', '803')), ['4.765', '803']);
  assert.deepEqual(resolveRange('4.765-803', text('4.765', '4.803')), ['4.765', '4.803']);
  assert.deepEqual(resolveRange('1.9.16-17', text('1.9.16', '1.9.17')), ['1.9.16', '1.9.17']);
});

test('- を含む loc は、範囲より先に 1 つの箇所として読む', () => {
  assert.deepEqual(resolveRange('3-4', text('3', '4', '3-4')), ['3-4', '3-4']);
});

test('- を含む loc の範囲', () => {
  assert.deepEqual(resolveRange('3-4-7', text('3-4', '7')), ['3-4', '7']);
  assert.deepEqual(resolveRange('2-3-4', text('2', '3-4')), ['2', '3-4']);
});

test('ない箇所', () => {
  assert.equal(resolveRange('9.9', text('1.1')), undefined);
  assert.equal(resolveRange('1.1-9.9', text('1.1')), undefined);
  assert.equal(resolveRange('', text('1.1')), undefined);
});
