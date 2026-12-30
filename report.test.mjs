import test from 'node:test'
import assert from 'node:assert/strict'
import { allowed, preview } from './limit.mjs'

for (const n of [1, 2500, 5000, 5001, 0, -1, 1.5, '2', null, NaN, Infinity, true]) {
  test('count ' + n, () => assert.equal(allowed(n), [1,2500,5000].includes(n)))
}
for (const text of ['1','2500','5000','0001','','abc','0','-1','1.5','5001','5e2',' 2','2\n',null]) {
  test('preview ' + JSON.stringify(text), () => {
    const calls = []
    const result = preview(text, n => calls.push(n))
    const ok = ['1','2500','5000','0001'].includes(text)
    assert.deepEqual(calls, ok ? [Number(text)] : [])
    assert.equal(result, ok ? '预计导出' + Number(text) + '条' : '请输入1至5000的整数')
  })
}
