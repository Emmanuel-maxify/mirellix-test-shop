// Money formatting — NGN throughout. Pure, no side effects.
export function formatNGN(amount) {
  const n = Math.round(Number(amount) || 0)
  return '₦' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
