// Launch specs and launch MSRPs (US$), from the Wikipedia spec tables (AMD Ryzen, Raptor Lake,
// Arrow Lake, Radeon RX 7000/9000, Intel Arc) and NVIDIA's own spec pages. null = not published.
// CPU: c cores, t threads, base/boost GHz, w = rated power (AMD TDP; Intel base power), mw = Intel max turbo power
export const CPUS = [
  { id: 'r9-9950x3d', n: 'Ryzen 9 9950X3D', b: 'AMD', s: 'AM5', c: '16', t: 32, base: 4.3, boost: 5.7, w: 170, p: 699, y: 2025, oc: true, ig: true },
  { id: 'r9-9950x', n: 'Ryzen 9 9950X', b: 'AMD', s: 'AM5', c: '16', t: 32, base: 4.3, boost: 5.7, w: 170, p: 649, y: 2024, oc: true, ig: true },
  { id: 'r9-9900x', n: 'Ryzen 9 9900X', b: 'AMD', s: 'AM5', c: '12', t: 24, base: 4.4, boost: 5.6, w: 120, p: 499, y: 2024, oc: true, ig: true },
  { id: 'r7-9800x3d', n: 'Ryzen 7 9800X3D', b: 'AMD', s: 'AM5', c: '8', t: 16, base: 4.7, boost: 5.2, w: 120, p: 479, y: 2024, oc: true, ig: true },
  { id: 'r7-9700x', n: 'Ryzen 7 9700X', b: 'AMD', s: 'AM5', c: '8', t: 16, base: 3.8, boost: 5.5, w: 65, p: 359, y: 2024, oc: true, ig: true },
  { id: 'r5-9600x', n: 'Ryzen 5 9600X', b: 'AMD', s: 'AM5', c: '6', t: 12, base: 3.9, boost: 5.4, w: 65, p: 279, y: 2024, oc: true, ig: true },
  { id: 'r9-7950x3d', n: 'Ryzen 9 7950X3D', b: 'AMD', s: 'AM5', c: '16', t: 32, base: 4.2, boost: 5.7, w: 120, p: 699, y: 2023, oc: true, ig: true },
  { id: 'r9-7950x', n: 'Ryzen 9 7950X', b: 'AMD', s: 'AM5', c: '16', t: 32, base: 4.5, boost: 5.7, w: 170, p: 699, y: 2022, oc: true, ig: true },
  { id: 'r9-7900x', n: 'Ryzen 9 7900X', b: 'AMD', s: 'AM5', c: '12', t: 24, base: 4.7, boost: 5.6, w: 170, p: 549, y: 2022, oc: true, ig: true },
  { id: 'r7-7800x3d', n: 'Ryzen 7 7800X3D', b: 'AMD', s: 'AM5', c: '8', t: 16, base: 4.2, boost: 5.0, w: 120, p: 449, y: 2023, oc: true, ig: true },
  { id: 'r7-7700x', n: 'Ryzen 7 7700X', b: 'AMD', s: 'AM5', c: '8', t: 16, base: 4.5, boost: 5.4, w: 105, p: 399, y: 2022, oc: true, ig: true },
  { id: 'r5-7600x', n: 'Ryzen 5 7600X', b: 'AMD', s: 'AM5', c: '6', t: 12, base: 4.7, boost: 5.3, w: 105, p: 299, y: 2022, oc: true, ig: true },
  { id: 'r5-7600', n: 'Ryzen 5 7600', b: 'AMD', s: 'AM5', c: '6', t: 12, base: 3.8, boost: 5.1, w: 65, p: 229, y: 2023, oc: true, ig: true },
  { id: 'r7-5800x3d', n: 'Ryzen 7 5800X3D', b: 'AMD', s: 'AM4', c: '8', t: 16, base: 3.4, boost: 4.5, w: 105, p: 449, y: 2022, oc: true, ig: false },
  { id: 'r7-5700x3d', n: 'Ryzen 7 5700X3D', b: 'AMD', s: 'AM4', c: '8', t: 16, base: 3.0, boost: 4.1, w: 105, p: 249, y: 2024, oc: true, ig: false },
  { id: 'r5-5600', n: 'Ryzen 5 5600', b: 'AMD', s: 'AM4', c: '6', t: 12, base: 3.5, boost: 4.4, w: 65, p: 199, y: 2022, oc: true, ig: false },
  { id: 'u9-285k', n: 'Core Ultra 9 285K', b: 'Intel', s: 'LGA1851', c: '8P + 16E', t: 24, base: 3.7, boost: 5.7, w: 125, mw: 250, p: 589, y: 2024, oc: true, ig: true },
  { id: 'u7-265k', n: 'Core Ultra 7 265K', b: 'Intel', s: 'LGA1851', c: '8P + 12E', t: 20, base: 3.9, boost: 5.5, w: 125, mw: 250, p: 394, y: 2024, oc: true, ig: true },
  { id: 'u5-245k', n: 'Core Ultra 5 245K', b: 'Intel', s: 'LGA1851', c: '6P + 8E', t: 14, base: 4.2, boost: 5.2, w: 125, mw: 159, p: 309, y: 2024, oc: true, ig: true },
  { id: 'i9-14900k', n: 'Core i9-14900K', b: 'Intel', s: 'LGA1700', c: '8P + 16E', t: 32, base: 3.2, boost: 6.0, w: 125, mw: 253, p: 589, y: 2023, oc: true, ig: true },
  { id: 'i7-14700k', n: 'Core i7-14700K', b: 'Intel', s: 'LGA1700', c: '8P + 12E', t: 28, base: 3.4, boost: 5.6, w: 125, mw: 253, p: 409, y: 2023, oc: true, ig: true },
  { id: 'i5-14600k', n: 'Core i5-14600K', b: 'Intel', s: 'LGA1700', c: '6P + 8E', t: 20, base: 3.5, boost: 5.3, w: 125, mw: 181, p: 319, y: 2023, oc: true, ig: true },
  { id: 'i5-14400f', n: 'Core i5-14400F', b: 'Intel', s: 'LGA1700', c: '6P + 4E', t: 16, base: 2.5, boost: 4.7, w: 65, mw: 148, p: 196, y: 2024, oc: false, ig: false },
]

// GPU: v VRAM GB, w board power W, psu = maker's recommended PSU W, len mm and slots for the maker's own card
export const GPUS = [
  { id: 'rtx5090', n: 'GeForce RTX 5090', b: 'NVIDIA', v: 32, w: 575, psu: 1000, len: 304, p: 1999, y: 2025 },
  { id: 'rtx5080', n: 'GeForce RTX 5080', b: 'NVIDIA', v: 16, w: 360, psu: 850, len: 304, p: 999, y: 2025 },
  { id: 'rtx5070ti', n: 'GeForce RTX 5070 Ti', b: 'NVIDIA', v: 16, w: 300, psu: 750, len: null, p: 749, y: 2025 },
  { id: 'rtx5070', n: 'GeForce RTX 5070', b: 'NVIDIA', v: 12, w: 250, psu: 650, len: 242, p: 549, y: 2025 },
  { id: 'rtx5060ti', n: 'GeForce RTX 5060 Ti 16GB', b: 'NVIDIA', v: 16, w: 180, psu: 600, len: null, p: 429, y: 2025 },
  { id: 'rtx5060', n: 'GeForce RTX 5060', b: 'NVIDIA', v: 8, w: 145, psu: 550, len: null, p: 299, y: 2025 },
  { id: 'rtx4090', n: 'GeForce RTX 4090', b: 'NVIDIA', v: 24, w: 450, psu: 850, len: 304, p: 1599, y: 2022 },
  { id: 'rtx4080s', n: 'GeForce RTX 4080 Super', b: 'NVIDIA', v: 16, w: 320, psu: 750, len: 304, p: 999, y: 2024 },
  { id: 'rtx4070tis', n: 'GeForce RTX 4070 Ti Super', b: 'NVIDIA', v: 16, w: 285, psu: 700, len: null, p: 799, y: 2024 },
  { id: 'rtx4070s', n: 'GeForce RTX 4070 Super', b: 'NVIDIA', v: 12, w: 220, psu: 650, len: 244, p: 599, y: 2024 },
  { id: 'rtx4070', n: 'GeForce RTX 4070', b: 'NVIDIA', v: 12, w: 200, psu: 650, len: 244, p: 599, y: 2023 },
  { id: 'rtx4060ti', n: 'GeForce RTX 4060 Ti 8GB', b: 'NVIDIA', v: 8, w: 160, psu: 550, len: 244, p: 399, y: 2023 },
  { id: 'rtx4060', n: 'GeForce RTX 4060', b: 'NVIDIA', v: 8, w: 115, psu: 550, len: null, p: 299, y: 2023 },
  { id: 'rx9070xt', n: 'Radeon RX 9070 XT', b: 'AMD', v: 16, w: 304, psu: null, len: null, p: 599, y: 2025 },
  { id: 'rx9070', n: 'Radeon RX 9070', b: 'AMD', v: 16, w: 220, psu: null, len: null, p: 549, y: 2025 },
  { id: 'rx9060xt', n: 'Radeon RX 9060 XT 16GB', b: 'AMD', v: 16, w: 160, psu: null, len: null, p: 349, y: 2025 },
  { id: 'rx7900xtx', n: 'Radeon RX 7900 XTX', b: 'AMD', v: 24, w: 355, psu: null, len: null, p: 999, y: 2022 },
  { id: 'rx7900xt', n: 'Radeon RX 7900 XT', b: 'AMD', v: 20, w: 315, psu: null, len: null, p: 899, y: 2022 },
  { id: 'rx7900gre', n: 'Radeon RX 7900 GRE', b: 'AMD', v: 16, w: 260, psu: null, len: null, p: 549, y: 2024 },
  { id: 'rx7800xt', n: 'Radeon RX 7800 XT', b: 'AMD', v: 16, w: 263, psu: null, len: null, p: 499, y: 2023 },
  { id: 'rx7700xt', n: 'Radeon RX 7700 XT', b: 'AMD', v: 12, w: 245, psu: null, len: null, p: 449, y: 2023 },
  { id: 'rx7600', n: 'Radeon RX 7600', b: 'AMD', v: 8, w: 165, psu: null, len: null, p: 269, y: 2023 },
  { id: 'arcb580', n: 'Arc B580', b: 'Intel', v: 12, w: 190, psu: null, len: null, p: 249, y: 2024 },
  { id: 'arcb570', n: 'Arc B570', b: 'Intel', v: 10, w: 150, psu: null, len: null, p: 219, y: 2025 },
]

// Chipsets per socket. oc: CPU overclocking allowed. ram: memory types the platform supports.
export const SOCKETS = {
  AM5: { ram: ['DDR5'], chips: [['X870E', true], ['X870', true], ['B850', true], ['B840', false], ['X670E', true], ['X670', true], ['B650E', true], ['B650', true], ['A620', false]] },
  AM4: { ram: ['DDR4'], chips: [['X570', true], ['B550', true]] },
  LGA1851: { ram: ['DDR5'], chips: [['Z890', true], ['B860', false]] },
  LGA1700: { ram: ['DDR5', 'DDR4'], chips: [['Z790', true], ['B760', false]] },
}
