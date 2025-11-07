import React from 'react'
import CartItems from '../CartItems/CartItems'
import CartSubSummary from '../CartSubSummary/CartSubSummary'
import { Totals } from '../../types'
import './SummaryCard.css'

const SummaryCard = ({ totals }: { totals: Totals }) => (
  <section className="summary-card">
    <div className="summary-card__header">
      <h2>Order Summary</h2>
      <p>Track your totals and basket contents.</p>
    </div>

    <div className="summary-card__content">
      <CartItems items={totals.itemsBreakdown} />
      <CartSubSummary totals={totals} />
    </div>
  </section>
)

export default SummaryCard
