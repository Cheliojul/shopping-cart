# Shopping Cart Application

A React-based shopping cart application with real-time discount calculation and order summary. Built with React, Vite, and TypeScript.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the Project

**Development mode:**
```bash
npm run dev
```
This starts the Vite development server, typically at `http://localhost:5173`

**Run tests:**
```bash
npm test
```

## Architecture & Design Decisions

### Component Structure

The application follows a modular component architecture:

- **`App.jsx`** - Main application component that renders the shopping interface
- **`components/ShoppingItem/`** - Individual product display with quantity controls
- **`components/SummaryCard/`** - Order summary container
- **`components/CartItems/`** - Displays cart items breakdown
- **`components/CartSubSummary/`** - Shows pricing details (subtotal, discounts, VAT, total)
- **`components/QuantitySelector/`** - Reusable quantity input with increment/decrement buttons
- **`hooks/useCart.tsx`** - Custom hook managing all cart logic (quantities and totals calculation)
- **`discounts/rules.ts`** - Discount rule definitions
- **`types/index.ts`** - TypeScript type definitions

This separation of concerns makes the codebase maintainable and allows components to be easily tested and modified independently.

### Cart State Management

All cart logic is centralized in a single custom hook (`useCart`) that manages both cart quantities and totals calculation. This unified approach was chosen for several reasons:

1. **Single Source of Truth**: All cart-related state and logic lives in one place, making it easier to understand, maintain, and test. The `useCart` hook handles:
   - Cart item quantities (increment, decrement, set, remove)
   - Automatic totals calculation (subtotal, discounts, VAT, total)
   - Cart state management

2. **Immutable Updates**: Cart quantities are managed using React's `useReducer` hook with a `cartReducer` function, making sure state updates are immutable. This is for React's rendering optimization and prevents accidental state mutations.

3. **Automatic Totals Calculation**: Totals are automatically recalculated using `useMemo` that calls a `calculateTotals` function whenever the cart changes. This function:
   - Filters out items with zero quantity
   - Calculates subtotal from cart entries
   - Expands the cart into individual items for discount rule processing
   - Applies all discount rules sequentially
   - Calculates VAT (20% by default) and final total
   - Returns a complete `Totals` object with all breakdown information

4. **Clean Component Interface**: The `useCart` hook returns a cohesive API:
   - **Cart State**: `cart`, `cartEntries`, `getQuantity(itemName)`
   - **Cart Operations**: `incrementItem`, `decrementItem`, `setItemQuantity`, `removeItem`
   - **Totals**: `totals` (complete totals object with all calculations)
   
   The `App.jsx` component simply calls `useCart()` and receives everything it needs, reducing complexity and making the component easier to read and maintain.

5. **Type Safety**: The implementation uses TypeScript types (`Totals`, `DiscountBreakdown`, `CartEntry`) throughout, ensuring type safety. The `calculateTotals` function is explicitly typed to return `Totals`, and discount breakdowns are properly typed to prevent type errors.

The cart state is stored as an object keyed by item name, which allows for O(1) lookups and efficient updates. When an item's quantity reaches zero, it's automatically removed from the state object. Totals (including discount calculations) are computed reactively via `useMemo` whenever the cart entries change, ensuring they're always accurate and up-to-date without any manual recalculation.

### Discount Rules System

The discount system is designed to be extensible and maintainable:

1. **Rule-Based Architecture**: Discounts are defined as an array of rule objects in `src/discounts/rules.ts`. Each rule implements a standard interface:
   - `id`: Unique identifier for the rule
   - `description`: Human-readable description
   - `apply`: Function that receives cart context and returns a discount amount

2. **Context Object**: Rules receive a context object containing:
   - `cart`: An expanded array where each item appears once per quantity (useful for per-item discounts)
   - `itemsBreakdown`: Aggregated items with quantities and totals (useful for category-based or bulk discounts)

3. **Sequential Application**: Rules are applied in order, and discounts stack (multiple discounts can apply simultaneously).

4. **Easy Extension**: To add a new discount rule, simply add a new object to the `discountRules` array:
```typescript
{
  id: 'new-rule-id',
  description: 'Description of the discount',
  apply: ({ cart, itemsBreakdown }) => {
    // Calculate discount logic here
    return { amount: calculatedDiscount }
  }
}
```

This design makes it trivial to add new discount types (e.g., "buy 2 get 1 free", "category-specific discounts", "loyalty discounts") without modifying existing code or the core calculation logic.

### Edge Cases Handled

The application handles several edge cases to ensure robustness:

1. **Empty Cart**: 
   - Items with `quantity > 0` are filtered out during totals calculation
   - The summary gracefully displays zero values when the cart is empty
   - No errors occur when applying discounts to an empty cart

2. **Zero Quantity**:
   - When quantity is set to 0, the item is automatically removed from the cart state
   - Decrementing below 1 removes the item from the cart
   - The decrement button is disabled when quantity is 0

3. **Invalid Input**:
   - The `sanitizeQuantity` function handles:
     - `NaN` values (returns 0)
     - Negative numbers (clamped to 0)
     - Non-integer values (floored to nearest integer)
     - Non-numeric strings (returns 0)
   - Input validation in `QuantitySelector` prevents non-numeric input

4. **Non-Existent Items**:
   - Operations on items not in the cart are safely handled (no-op for decrement/remove)
   - `getQuantity` returns 0 for items not in the cart

5. **Discount Edge Cases**:
   - Discounts return `null` or `undefined` when not applicable (handled gracefully)
   - Discount amounts are validated and default to 0 if invalid
   - Multiple discounts can stack without causing calculation errors
   - Discounts are only applied to items with quantity > 0

6. **State Consistency**:
   - Cart state and totals are always kept in sync through `useMemo` that recalculates totals whenever `cartEntries` changes
   - Totals are automatically recalculated on every cart change, ensuring accuracy without manual intervention

