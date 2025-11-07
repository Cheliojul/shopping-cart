import React from 'react'
import { CartSummaryItem } from '../../types'
import { formatCurrency } from '../../utils/formatters'
import './CartItems.css'

const CartItems = ({ items }: { items: CartSummaryItem[] }) => (
  <div className="cart-items">
    <h3 className="cart-items__heading">Items in cart</h3>
    {items.length === 0 ? (
      <p className="cart-items__empty">No items added yet.</p>
    ) : (
      <ul className="cart-items__list">
        {items.map((item) => (
          <li key={item.name} className="cart-items__list-item">
            <span className="cart-items__name">
              {item.name} × {item.quantity}
            </span>
            <span className="cart-items__total">{formatCurrency(item.total)}</span>
          </li>
        ))}
      </ul>
    )}
  </div>
)

export default CartItems
