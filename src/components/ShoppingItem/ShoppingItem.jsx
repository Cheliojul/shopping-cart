import QuantitySelector from '../QuantitySelector/QuantitySelector'
import { formatCurrency } from '../../utils/formatters'
import './ShoppingItem.css'

const ShoppingItem = ({ item, quantity, onIncrement, onDecrement, onQuantityChange, onRemove }) => {
  const { name, price, category } = item

  const showQuantitySelector = quantity > 0

  return (
    <article className="shopping-item">
      <div className="shopping-item__header">
        <div>
          <h2 className="shopping-item__title">{name}</h2>
          <p className="shopping-item__category">{category}</p>
        </div>
        <div className="shopping-item__meta">
          <span className="shopping-item__price">{formatCurrency(price)}</span>
          {quantity > 0 && <span className="shopping-item__quantity">In cart: {quantity}</span>}
        </div>
      </div>

      {!showQuantitySelector ? (
        <button
          type="button"
          className="shopping-item__add-button"
          onClick={onIncrement}
        >
          Add to cart
        </button>
      ) : (
        <div className="shopping-item__quantity-section">
          <QuantitySelector
            value={quantity}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            onChange={onQuantityChange}
          />
          <button
            type="button"
            className="shopping-item__remove-button"
            onClick={onRemove}
          >
            Remove item
          </button>
        </div>
      )}
    </article>
  )
}

export default ShoppingItem
