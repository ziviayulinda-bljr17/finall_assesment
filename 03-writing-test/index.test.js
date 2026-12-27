import assert from 'node:assert';
import { test } from 'node:test';
import { sum } from './index.js';

test('sum menjumlahkan dua angka', () => {
	assert.strictEqual(sum(2, 3), 5);
});
