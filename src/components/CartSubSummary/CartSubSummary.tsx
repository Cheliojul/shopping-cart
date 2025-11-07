import React from 'react'
import SummaryRow from '../SummaryRow/SummaryRow'
import { Totals } from '../../types'
import { formatCurrency } from '../../utils/formatters'
import './CartSubSummary.css'

const CartSubSummary = ({ totals }: { totals: Totals }) => (
  <div className="cart-sub-summary">
    <div className="cart-sub-summary__rows">
      <SummaryRow label="Subtotal" amount={formatCurrency(totals.subtotal)} />
      <SummaryRow label="Discounts" amount={formatCurrency(-totals.discountsApplied)} />
      {totals.appliedDiscounts.length > 0 && (
        <ul className="cart-sub-summary__discounts">
          {totals.appliedDiscounts.map((discount) => (
            <li key={discount.id}>
              <span>{discount.description}</span>
              <span>-{formatCurrency(discount.amount)}</span>
            </li>
          ))}
        </ul>
      )}
      <SummaryRow label="Total After Discounts" amount={formatCurrency(totals.totalAfterDiscounts)} />
      <SummaryRow label="VAT" amount={formatCurrency(totals.vatAmount)} />
    </div>

    <div className="cart-sub-summary__total">
      <span>Total Payable</span>
      <span>{formatCurrency(totals.totalPayable)}</span>
    </div>
  </div>
)

export default CartSubSummary
