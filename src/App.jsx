import ShoppingItem from './components/ShoppingItem/ShoppingItem'
import SummaryCard from './components/SummaryCard/SummaryCard'
import useCart from './hooks/useCart'
import './App.css'

const mockData = [
  { name: 'HP EliteBook 12', price: 1200, category: 'Electronics' },
  { name: 'Coffee Beans', price: 20, category: 'Groceries' },
  { name: 'Harry Potter 1', price: 15, category: 'Books' },
  { name: 'Tool box', price: 145, category: 'Tools' },
]

function App() {
  const {
    getQuantity,
    incrementItem,
    decrementItem,
    setItemQuantity,
    removeItem,
    totals,
  } = useCart()

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Shopping Cart</h1>
        <p className="app__subtitle">Add products to see your order summary update in real time.</p>
      </header>

      <main className="app__content">
        <section className="app__catalog">
          {mockData.map((item) => (
            <ShoppingItem
              key={item.name}
              item={item}
              quantity={getQuantity(item.name)}
              onIncrement={() => incrementItem(item)}
              onDecrement={() => decrementItem(item)}
              onQuantityChange={(value) => setItemQuantity(item, value)}
              onRemove={() => removeItem(item)}
            />
          ))}
        </section>

        <div className="app__summary">
          <SummaryCard totals={totals} />
        </div>
      </main>
    </div>
  )
}

export default App
