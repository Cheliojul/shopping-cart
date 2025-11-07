import { describe, it, expect } from 'vitest'
import { discountRules } from '../rules'

const buildItemsBreakdown = (cart) => {
  const map = new Map()

  cart.forEach((item) => {
    const existing = map.get(item.name)
    if (existing) {
      existing.quantity += 1
      existing.total += item.price
    } else {
      map.set(item.name, {
        name: item.name,
        category: item.category,
        quantity: 1,
        total: item.price,
      })
    }
  })

  return Array.from(map.values())
}

const applyAllDiscounts = (cart) => {
  const itemsBreakdown = buildItemsBreakdown(cart)

  return discountRules.reduce(
    (acc, rule) => {
      const { amount = 0 } = rule.apply({ cart, itemsBreakdown }) || {}
      const value = Number(amount) || 0

      if (value > 0) {
        acc.totalDiscount += value
        acc.appliedDiscounts.push({ id: rule.id, amount: value })
      }

      return acc
    },
    { totalDiscount: 0, appliedDiscounts: [] }
  )
}

describe('discount rules', () => {
  it('applies 10% discount only to electronics items', () => {
    const cart = [
      { name: 'Laptop', category: 'Electronics', price: 10 },
      { name: 'Headphones', category: 'Electronics', price: 20 },
      { name: 'Novel', category: 'Books', price: 5 },
      { name: 'Bible', category: 'Books', price: 3 },
    ]

    const { totalDiscount, appliedDiscounts } = applyAllDiscounts(cart)
    
    expect(totalDiscount).toBeCloseTo((10 + 20) * 0.1)
    expect(appliedDiscounts).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 'electronics-10', amount: (10 + 20) * 0.1 }),
      ])
    )
  })

  it('applies bulk discount when cart total exceeds threshold', () => {
    const cart = [{ name: 'Monitor', category: 'Electronics', price: 300 }]

    const { totalDiscount, appliedDiscounts } = applyAllDiscounts(cart)

    expect(totalDiscount).toBeCloseTo(300 * 0.1 + 10)
    expect(appliedDiscounts).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 'electronics-10', amount: 30 }),
        expect.objectContaining({ id: 'bulk-10', amount: 10 }),
      ])
    )
  })

  it('does not apply bulk discount below the threshold', () => {
    const cart = [{ name: 'Book', category: 'Books', price: 15 }]

    const { totalDiscount, appliedDiscounts } = applyAllDiscounts(cart)

    expect(totalDiscount).toBe(0)
    expect(appliedDiscounts).toEqual([])
  })
})
