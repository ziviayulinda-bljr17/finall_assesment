import assert from 'node:assert';
import { test } from 'node:test';
import sum from './index.js';

test('sum menjumlahkan dua angka non-negatif', () => {
	assert.strictEqual(sum(2, 3), 5);
	assert.strictEqual(sum(0, 0), 0);
});

test('sum mengembalikan 0 jika salah satu argumen bukan angka', () => {
	assert.strictEqual(sum('2', 3), 0);
	assert.strictEqual(sum(2, '3'), 0);
});

test('sum mengembalikan 0 jika salah satu argumen negatif', () => {
	assert.strictEqual(sum(-2, 3), 0);
	assert.strictEqual(sum(2, -3), 0);
});
