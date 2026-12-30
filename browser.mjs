import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'

const server = createServer((req,res) => {
  if (!['/','/limit.mjs'].includes(req.url)) return res.writeHead(404).end()
  const html = req.url === '/'
  res.setHeader('Content-Type',html?'text/html; charset=utf-8':'text/javascript')
  res.end(readFileSync(html?'index.html':'limit.mjs'))
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
let browser
try {
  browser = await chromium.launch({channel:process.platform === 'win32'?'msedge':'chrome'})
  for (const width of [320,1440]) {
    const p = await browser.newPage({viewport:{width,height:760}})
    await p.goto('http://127.0.0.1:'+server.address().port)
    const press = key=>p.keyboard.press(key)
    const active = ()=>p.evaluate(()=>document.activeElement.tagName)
    const result = p.getByRole('status')
    await press('Tab')
    assert.equal(await active(),'INPUT')
    await p.keyboard.type('5001')
    await press('Tab')
    assert.equal(await active(),'BUTTON')
    await press('Enter')
    assert.equal(await active(),'INPUT')
    assert.equal(await p.locator('input').inputValue(),'5001')
    assert.equal(await result.textContent(),'请输入1至5000的整数')
    await press('Control+a')
    await p.keyboard.type('5000')
    assert.equal(await result.textContent(),'')
    await press('Enter')
    assert.equal(await result.textContent(),'预计导出5000条')
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    console.log('Keyboard, feedback and layout passed at',width)
    await p.close()
  }
} finally {
  await browser?.close()
  server.close()
}
