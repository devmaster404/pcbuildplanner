import assert from 'node:assert/strict'
import { check, cpuPeak, cpu } from './calc.js'
import { CPUS, GPUS, SOCKETS } from './data.js'

// 9800X3D (120 W TDP → 162 W PPT) + 5090 (575 W) + 75 = 812 W; NVIDIA asks 1000 W, 812/0.8 → 1050 W
const a = check({ cpu: 'r7-9800x3d', gpu: 'rtx5090', chip: 'X870E', ram: 'DDR5', psu: 850, clear: 300 })
assert.equal(cpuPeak(cpu('r7-9800x3d')), 162); assert.equal(a.load, 812); assert.equal(a.rec, 1050)
assert.equal(a.cost, 479 + 1999)
assert.ok(a.issues.some(i => /850 W.*works/.test(i[1]))) // above load, below rec
assert.ok(a.issues.some(i => i[0] === 'bad' && /304 mm/.test(i[1]))) // too long for 300 mm
assert.equal(a.ok, false)
// Intel uses max turbo power; locked board warning; DDR4 kept on LGA1700
const b = check({ cpu: 'i5-14600k', gpu: 'rtx4070', chip: 'B760', ram: 'DDR4', psu: 750 })
assert.equal(b.load, 181 + 200 + 75); assert.equal(b.ram, 'DDR4'); assert.ok(b.issues.some(i => /B760/.test(i[1]))); assert.ok(b.ok)
// AM4 forces DDR4 and a valid chipset; no-iGPU CPU without a card is an error
const c = check({ cpu: 'r5-5600', gpu: '', chip: 'X870E', ram: 'DDR5' })
assert.equal(c.ram, 'DDR4'); assert.equal(c.chip, 'X570'); assert.equal(c.ok, false)
// every part has the fields the page needs
for (const x of CPUS) assert.ok(SOCKETS[x.s] && x.p && x.w)
for (const g of GPUS) assert.ok(g.w && g.p && g.v)
console.log('pc build tests passed')
