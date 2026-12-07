/**
 * Tabla de precios de Cliché — cada aroma se vende por unidad o en kit
 * (mismo aroma). Precios FIJOS por tier (no son múltiplos del unitario).
 * Fuente única usada por la ficha de producto y validada en el checkout.
 */
export interface PriceTier {
  id: string
  units: number
  price: number
  label: string
  badge?: string
}

// ── Envío incluido (desde el 2-dic-2026, pedido de la marca) ───────────────
// Cada unidad y cada kit suma ENVIO_INCLUIDO en su precio y al final no se
// cobra flete. El precio por unidad vive en la tabla `products` (ya con el
// envío); los kits y la Colección, aquí y en lib/coleccion.
export const ENVIO_INCLUIDO = 20_000
// 6-dic-2026: base +25 % (78.000 → 97.500, kits y Colección igual) y encima el envío.
export const UNIT_PRICE = 97_500 + ENVIO_INCLUIDO

/** Lo que valen n frascos por separado, con UN solo envío (nunca uno por frasco). */
export const separadoUnidades = (n: number) => n * (UNIT_PRICE - ENVIO_INCLUIDO) + ENVIO_INCLUIDO

/** El descuento de un cupón aplica solo al producto: el envío incluido queda fuera. */
export const baseDescuento = (subtotal: number) => Math.max(0, subtotal - ENVIO_INCLUIDO)

export const PRICE_TIERS: PriceTier[] = [
  { id: "unit", units: 1, price: UNIT_PRICE, label: "1 unidad" },
  { id: "x3",   units: 3, price: 181_300 + ENVIO_INCLUIDO, label: "Kit x3" },
  { id: "x4",   units: 4, price: 237_500 + ENVIO_INCLUIDO, label: "Kit x4", badge: "Recomendado" },
  { id: "x6",   units: 6, price: 350_000 + ENVIO_INCLUIDO, label: "Kit x6", badge: "Mejor precio" },
]

export const TIER_BY_ID: Record<string, PriceTier> = Object.fromEntries(
  PRICE_TIERS.map((t) => [t.id, t]),
)

const SEP = "::"

/** id de carrito para una variante: el unitario conserva el id real del producto. */
export function makeVariantId(productId: string, tierId: string): string {
  return tierId === "unit" ? productId : `${productId}${SEP}${tierId}`
}

/** separa un id de variante en { id base del producto, tier }. */
export function parseVariantId(id: string): { baseId: string; tier: PriceTier } {
  const idx = id.indexOf(SEP)
  if (idx === -1) return { baseId: id, tier: TIER_BY_ID["unit"] }
  const baseId = id.slice(0, idx)
  const tierId = id.slice(idx + SEP.length)
  return { baseId, tier: TIER_BY_ID[tierId] ?? TIER_BY_ID["unit"] }
}

/** ahorro de un kit frente a las unidades sueltas (el envío no cuenta como ahorro). */
export function tierSavings(tier: PriceTier): number {
  return Math.max(0, separadoUnidades(tier.units) - tier.price)
}
