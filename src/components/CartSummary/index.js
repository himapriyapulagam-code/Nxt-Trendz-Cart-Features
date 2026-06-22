import CartContext from '../../context/CartContext'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      // ✅ total items
      const totalItems = cartList.reduce(
        (acc, each) => acc + each.quantity,
        0,
      )

      // ✅ total amount
      const totalAmount = cartList.reduce(
        (acc, each) => acc + each.price * each.quantity,
        0,
      )

      return (
        <div className="cart-summary-container">
          <h1 className="order-total">
            Order Total: <span>Rs {totalAmount}/-</span>
          </h1>

          <p className="total-items">{totalItems} Items in cart</p>

          <button type="button" className="checkout-button">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
