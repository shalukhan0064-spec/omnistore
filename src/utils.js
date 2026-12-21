export const money = (n) => '₹' + Number(n).toLocaleString('en-IN')
export const digitsOnly = (s, max) => s.replace(/\D/g, '').slice(0, max)
export const isPhone = (s) => /^\d{10}$/.test(s)
export const isPincode = (s) => /^\d{6}$/.test(s)
export const makeOrderNumber = () =>
  'OS-' + Date.now().toString().slice(-6) + Math.floor(100 + Math.random() * 900)