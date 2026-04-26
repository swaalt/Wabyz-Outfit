import type { Garment, Outfit } from '@/models/types'

/** Sugiere las 3 mejores combinaciones de 3 prendas del closet (excluyendo outfit actual) */
export const suggestBetterCombos = (
  closet: Garment[],
  currentOutfit: Outfit
): Garment[][] => {
  if (closet.length < 3) return []

  // Filtrar prendas no usadas en outfit actual
  const unused = closet.filter(g => !currentOutfit.garments.includes(g.id))
  const used = closet.filter(g => currentOutfit.garments.includes(g.id))

  if (used.length === 0) return []

  // Generar combinaciones: mantener 1-2 prendas del outfit actual + agregar del resto
  const combos: Garment[][] = []

  // Combo 1: solo agregar 1 nueva prenda al outfit actual (si hay)
  if (unused.length > 0) {
    combos.push([...used, unused[0]])
  }

  // Combo 2: cambiar 1 prenda del outfit actual
  if (used.length > 1 && unused.length > 0) {
    combos.push([used[0], ...unused.slice(0, used.length - 1)])
  }

  // Combo 3: nueva combinación aleatoria si hay suficiente ropa
  if (closet.length > 3) {
    combos.push(closet.slice(0, 3))
  }

  return combos.slice(0, 3)
}

/** Detecta qué tipo de prendas faltan en el outfit para mejorarlo */
export const detectMissingPieces = (garments: Garment[]): string[] => {
  const types = garments.map(g => g.type.toLowerCase())
  const missing: string[] = []

  const hasTop = types.some(t => ['t-shirt', 'shirt', 'blouse', 'top', 'sweater', 'hoodie'].includes(t))
  const hasBottom = types.some(t => ['jeans', 'pants', 'skirt', 'shorts', 'leggings', 'trousers'].includes(t))
  const hasShoes = types.some(t => ['shoes', 'sneakers', 'boots', 'heels', 'sandals'].includes(t))
  const hasDress = types.some(t => ['dress', 'gown', 'jumpsuit'].includes(t))
  const hasOuter = types.some(t => ['jacket', 'blazer', 'coat', 'cardigan'].includes(t))

  if (!hasDress) {
    if (!hasTop) missing.push('a top (shirt, blouse, or sweater)')
    if (!hasBottom) missing.push('bottoms (pants, jeans, or skirt)')
  }
  if (!hasShoes) missing.push('footwear (shoes or sneakers)')
  if (!hasOuter && (hasTop || hasDress)) missing.push('an outer layer (jacket or blazer) for a polished look')

  return missing.slice(0, 3) // máximo 3 sugerencias
}
