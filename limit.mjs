export function allowed(rows) {
  return Number.isInteger(rows) && rows >= 1 && rows <= 5000
}

export function preview(text, onValid) {
  const rows = typeof text === 'string' && /^[0-9]+$/.test(text) ? Number(text) : NaN
  if (!allowed(rows)) return '请输入1至5000的整数'
  onValid(rows)
  return `预计导出${rows}条`
}
