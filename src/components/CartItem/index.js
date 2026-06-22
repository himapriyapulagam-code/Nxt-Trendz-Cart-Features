import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import {AiFillCloseCircle} from 'react-icons/ai'

import CartContext from '../../context/CartContext'

import './index.css'

const CartItem = props => (
  <CartContext.Consumer>
    {value => {
      const {
        removeCartItem,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
      } = value

      const {itemDetails} = props
      const {id, title, brand, quantity, price, imageUrl} = itemDetails

      const onRemoveCartItem = () => {
        removeCartItem(id)
      }

      const onIncrement = () => {
        incrementCartItemQuantity(id)
      }

      const onDecrement = () => {
        decrementCartItemQuantity(id)
      }

      return (
        <li className="cart-item">
          <img className="cart-product-image" src={imageUrl} alt={title} />

          <div className="cart-item-details-container">
            <div className="cart-product-title-brand-container">
              <p className="cart-product-title">{title}</p>
              <p className="cart-product-brand">by {brand}</p>
            </div>

            {/* ✅ MINUS BUTTON (REQUIRED TEST ID) */}
            <div className="cart-quantity-container">
              <button
                type="button"
                className="quantity-controller-button"
                data-testid="minus"
                onClick={onDecrement}
              >
                <BsDashSquare color="#52606D" size={12} />
              </button>

              <p className="cart-quantity">{quantity}</p>

              {/* ✅ PLUS BUTTON (REQUIRED TEST ID) */}
              <button
                type="button"
                className="quantity-controller-button"
                data-testid="plus"
                onClick={onIncrement}
              >
                <BsPlusSquare color="#52606D" size={12} />
              </button>
            </div>

            <div className="total-price-remove-container">
              <p className="cart-total-price">
                Rs {price * quantity}/-
              </p>

              <button
                className="remove-button"
                type="button"
                onClick={onRemoveCartItem}
              >
                Remove
              </button>
            </div>
          </div>

          {/* ✅ REMOVE ICON (REQUIRED TEST ID) */}
          <button
            className="delete-button"
            type="button"
            data-testid="remove"
            onClick={onRemoveCartItem}
          >
            <AiFillCloseCircle color="#616E7C" size={20} />
          </button>
        </li>
      )
    }}
  </CartContext.Consumer>
)

export default CartItem