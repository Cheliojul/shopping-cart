import React from 'react'
import './SummaryRow.css'

interface SummaryRowProps {
  label: string
  amount: string
}

const SummaryRow = ({ label, amount }: SummaryRowProps) => (
  <div className="summary-row">
    <span className="summary-row__label">{label}</span>
    <strong className="summary-row__amount">{amount}</strong>
  </div>
)

export default SummaryRow
