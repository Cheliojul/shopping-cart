import { DiscountRule } from '../types'

export const discountRules: DiscountRule[] = [
  {
    id: 'electronics-10',
    description: '10% off electronics',
    apply: ({ cart }) => {
      const electronicsSubtotal = cart
        .filter((item) => item.category === 'Electronics')
        .reduce((sum, item) => sum + item.price, 0)

      const amount = electronicsSubtotal * 0.1
      return { amount }
    },
  },
  {
    id: 'bulk-10',
    description: '10$ bulk discount',
    apply: ({ cart }) => {
      const totalInCart = cart
        .reduce((sum, item) => sum + item.price, 0)

      const amount = totalInCart > 50 ? 10 : 0
      return { amount }
    },
  },
]
