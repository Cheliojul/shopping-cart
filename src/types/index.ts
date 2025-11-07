export interface CartEntry {
  name: string
  category: string
  price: number
  quantity: number
}

export interface CartSummaryItem {
  name: string
  category: string
  quantity: number
  total: number
}

export interface DiscountBreakdown {
  id: string
  description: string
  amount: number
}

export interface DiscountRuleContext {
  cart: Array<{
    name: string
    category: string
    price: number
  }>
  itemsBreakdown: CartSummaryItem[]
}

export interface DiscountRule {
  id: string
  description: string
  apply: (context: DiscountRuleContext) => { amount: number } | null | undefined
}

export interface Totals {
  subtotal: number
  discountsApplied: number
  totalAfterDiscounts: number
  vatAmount: number
  totalPayable: number
  itemsBreakdown: CartSummaryItem[]
  appliedDiscounts: DiscountBreakdown[]
}
