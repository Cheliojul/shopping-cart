import './QuantitySelector.css'

const QuantitySelector = ({ value, onIncrement, onDecrement, onChange }) => {
  const handleInputChange = (event) => {
    const nextValue = parseInt(event.target.value, 10)
    if (Number.isNaN(nextValue)) {
      return
    }
    onChange(nextValue)
  }

  return (
    <div className="quantity-selector">
      <button
        type="button"
        className="quantity-selector__button"
        onClick={onDecrement}
        disabled={value === 0}
      >
        −
      </button>
      <input
        type="number"
        min="0"
        className="quantity-selector__input"
        value={value}
        onChange={handleInputChange}
      />
      <button type="button" className="quantity-selector__button" onClick={onIncrement}>
        +
      </button>
    </div>
  )
}

export default QuantitySelector
