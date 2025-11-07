import { useCallback, useMemo, useReducer } from 'react'
import { discountRules } from '../discounts/rules'
import { Totals, DiscountBreakdown } from '../types'

const VAT_RATE = 0.2

const sanitizeQuantity = (value) => {
  const parsed = Number.isFinite(value) ? value : Number(value)
  if (Number.isNaN(parsed)) {
    return 0
  }
  return Math.max(0, Math.floor(parsed))
}

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT': {
      const prevEntry = state[action.item.name]
      const nextQuantity = sanitizeQuantity((prevEntry?.quantity ?? 0) + 1)
      return {
        ...state,
        [action.item.name]: {
          ...action.item,
          quantity: nextQuantity,
        },
      }
    }
    case 'DECREMENT': {
      const prevEntry = state[action.item.name]
      if (!prevEntry) {
        return state
      }
      const nextQuantity = sanitizeQuantity(prevEntry.quantity - 1)
      if (nextQuantity <= 0) {
        const { [action.item.name]: _, ...rest } = state
        return rest
      }
      return {
        ...state,
        [action.item.name]: {
          ...prevEntry,
          quantity: nextQuantity,
        },
      }
    }
    case 'SET': {
      const nextQuantity = sanitizeQuantity(action.quantity)
      if (nextQuantity <= 0) {
        if (!state[action.item.name]) {
          return state
        }
        const { [action.item.name]: _, ...rest } = state
        return rest
      }
      return {
        ...state,
        [action.item.name]: {
          ...action.item,
          quantity: nextQuantity,
        },
      }
    }
    case 'REMOVE': {
      if (!state[action.item.name]) {
        return state
      }
      const { [action.item.name]: _, ...rest } = state
      return rest
    }
    default:
      return state
  }
}

const calculateTotals = (cartEntries): Totals => {
  const filteredEntries = cartEntries.filter((entry) => entry.quantity > 0)

  const subtotal = filteredEntries.reduce((sum, entry) => sum + entry.price * entry.quantity, 0)

  const itemsBreakdown = filteredEntries.map((entry) => ({
    name: entry.name,
    category: entry.category,
    quantity: entry.quantity,
    total: entry.price * entry.quantity,
  }))

  const expandedCart = filteredEntries.flatMap((entry) =>
    Array.from({ length: entry.quantity }, () => ({
      name: entry.name,
      category: entry.category,
      price: entry.price,
    }))
  )

  const { totalDiscount, appliedDiscounts } = discountRules.reduce(
    (acc, rule) => {
      const result = rule.apply({ cart: expandedCart, itemsBreakdown }) || { amount: 0 }
      const amount = Number(result.amount) || 0

      if (amount > 0) {
        acc.totalDiscount += amount
        acc.appliedDiscounts.push({
          id: rule.id,
          description: rule.description,
          amount,
        })
      }

      return acc
    },
    { totalDiscount: 0, appliedDiscounts: [] as DiscountBreakdown[] }
  )

  const discountsApplied = totalDiscount
  const totalAfterDiscounts = subtotal - discountsApplied
  const vatAmount = totalAfterDiscounts * VAT_RATE
  const totalPayable = totalAfterDiscounts + vatAmount

  return {
    subtotal,
    discountsApplied,
    totalAfterDiscounts,
    vatAmount,
    totalPayable,
    itemsBreakdown,
    appliedDiscounts,
  }
}

const useCart = () => {
  const [cart, dispatch] = useReducer(cartReducer, {})

  const cartEntries = useMemo(() => Object.values(cart), [cart])

  // Calculate totals automatically whenever cart changes
  const totals = useMemo(() => calculateTotals(cartEntries), [cartEntries])

  const incrementItem = useCallback((item) => {
    dispatch({ type: 'INCREMENT', item })
  }, [])

  const decrementItem = useCallback((item) => {
    dispatch({ type: 'DECREMENT', item })
  }, [])

  const setItemQuantity = useCallback((item, quantity) => {
    dispatch({ type: 'SET', item, quantity })
  }, [])

  const removeItem = useCallback((item) => {
    dispatch({ type: 'REMOVE', item })
  }, [])

  const getQuantity = useCallback((itemName) => cart[itemName]?.quantity ?? 0, [cart])

  return {
    // Cart State
    cart,
    cartEntries,
    getQuantity,
    // Cart Operations
    incrementItem,
    decrementItem,
    setItemQuantity,
    removeItem,
    totals,
  }
}

export default useCart

