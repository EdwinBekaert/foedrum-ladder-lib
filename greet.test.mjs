import assert from 'node:assert/strict';
import { test } from 'node:test';
import { farewell, greet, greetAll } from './greet.mjs';

test('greets a visitor by name', () => {
  assert.equal(greet('Ann'), 'Hello, Ann!');
});

test('greets in French when the language is fr', () => {
  assert.equal(greet('Ann', 'fr'), 'Bonjour, Ann!');
});

test('greets in English when the language is en', () => {
  assert.equal(greet('Ann', 'en'), 'Hello, Ann!');
});

test('greets a single visitor in a group greeting as greet does', () => {
  assert.equal(greetAll(['Ann']), 'Hello, Ann!');
});

test('greets two visitors by both their names', () => {
  assert.equal(greetAll(['Ann', 'Bob']), 'Hello, Ann and Bob!');
});

test('greets three visitors with the last one named after and', () => {
  assert.equal(greetAll(['Ann', 'Bob', 'Cy']), 'Hello, Ann, Bob and Cy!');
});

test('says goodbye to a visitor by name', () => {
  assert.equal(farewell('Ann'), 'Goodbye, Ann!');
});
