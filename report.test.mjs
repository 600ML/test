import test from 'node:test'
import assert from 'node:assert/strict'
import { allowed } from './limit.mjs'

test('allows a small report', () => assert.equal(allowed(10), true))
