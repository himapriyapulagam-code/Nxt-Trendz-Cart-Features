import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import ProductItemDetails from './components/ProductItemDetails'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  // ✅ ADD ITEM (update quantity if exists)
  addCartItem = product => {
    this.setState(prevState => {
      const existingItem = prevState.cartList.find(
        each => each.id === product.id,
      )

      if (existingItem) {
        return {
          cartList: prevState.cartList.map(each =>
            each.id === product.id
              ? {...each, quantity: each.quantity + 1}
              : each,
          ),
        }
      }

      return {
        cartList: [...prevState.cartList, {...product, quantity: 1}],
      }
    })
  }

  // ✅ REMOVE SINGLE ITEM
  removeCartItem = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.filter(each => each.id !== id),
    }))
  }

  // ✅ INCREMENT
  incrementCartItemQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.map(each =>
        each.id === id
          ? {...each, quantity: each.quantity + 1}
          : each,
      ),
    }))
  }

  // ✅ DECREMENT (remove if 1)
  decrementCartItemQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList
        .map(each =>
          each.id === id
            ? {...each, quantity: each.quantity - 1}
            : each,
        )
        .filter(each => each.quantity > 0),
    }))
  }

  // ✅ REMOVE ALL
  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
          removeAllCartItems: this.removeAllCartItems,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/products" component={Products} />
          <ProtectedRoute
            exact
            path="/products/:id"
            component={ProductItemDetails}
          />
          <ProtectedRoute exact path="/cart" component={Cart} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App