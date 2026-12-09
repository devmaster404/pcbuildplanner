import { CPUS, GPUS, SOCKETS } from './data.js'

export const REST = 75 // ponytail: flat allowance for board, RAM, drives and fans; itemise if people ask
export const cpu = id => CPUS.find(c => c.id === id) ?? null
export const gpu = id => GPUS.find(g => g.id === id) ?? null
/** Peak CPU power: Intel's max turbo power, or AMD's socket limit (PPT = 1.35 × TDP). */
export const cpuPeak = c => c.mw ?? Math.round(c.w * 1.35)

/** Check one build: { cpu, gpu, chip, ram, psu, clear } ids/numbers → parts, totals and issues. */
export function check(b) {
  const C = cpu(b.cpu), G = gpu(b.gpu), sock = SOCKETS[C.s]
  const chip = sock.chips.find(([n]) => n === b.chip) ?? sock.chips[0]
  const ram = sock.ram.includes(b.ram) ? b.ram : sock.ram[0]
  const load = cpuPeak(C) + (G?.w ?? 0) + REST
  const rec = Math.max(G?.psu ?? 0, Math.ceil(load / 0.8 / 50) * 50)
  const issues = []
  if (!G && !C.ig) issues.push(['bad', `${C.n} has no built-in graphics, so this build needs a graphics card to show a picture.`])
  if (b.psu && b.psu < load) issues.push(['bad', `Your ${b.psu} W power supply is below the estimated ${load} W peak draw.`])
  else if (b.psu && b.psu < rec) issues.push(['warn', `Your ${b.psu} W power supply works, but ${rec} W is recommended for headroom.`])
  if (C.oc && !chip[1]) issues.push(['warn', `${chip[0]} boards cannot overclock the CPU, so the ${C.n}'s unlocked multiplier goes unused.`])
  if (G && b.clear && G.len && G.len > b.clear) issues.push(['bad', `The ${G.n} reference card is ${G.len} mm long, longer than your case's ${b.clear} mm clearance.`])
  if (G && b.clear && !G.len) issues.push(['info', `${G.b} does not publish a reference length for the ${G.n}; check the exact card's length against your ${b.clear} mm clearance.`])
  if (C.s === 'LGA1700') issues.push(['info', `LGA1700 boards are made for either DDR4 or DDR5, not both. Buy a ${ram} board.`])
  const cost = C.p + (G?.p ?? 0)
  return { C, G, chip: chip[0], oc: chip[1], ram, sock: C.s, load, rec, cost, issues, ok: !issues.some(i => i[0] === 'bad') }
}
