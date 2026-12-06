import React, { Component } from "react";
import products from "./data";
import ProductCard from "./components/ProductCard";
import ProductList from "./components/ProductList";
import "./App.css";

class App extends Component {

  constructor(props) {
    super(props);

    this.state = {
      cartItems: []
    };
  }

  handleAddToCart = (productObject) => {
    this.setState((prev) => {
      const exist = prev.cartItems.find(item => item.id === productObject.id);

      if (exist) {
        return {
          cartItems: prev.cartItems.map(item => item.id === productObject.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
          )
        }
      }
      //if not exist
      return {
        cartItems: [
          { ...productObject, quantity: 1 }, //last added items will appear first in the list board
          ...prev.cartItems
        ]
      }
    })
  }

  handleRemoveFromCart = (id) => {
    this.setState((prev) => {
      const existProduct = prev.cartItems.find(item => item.id === id);

      if (existProduct.quantity === 1) {
        return {
          cartItems: prev.cartItems.filter(item => item.id !== id)
        };
      }

      return {
        cartItems: prev.cartItems.map(item => item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
    )}
    })

  }

  render() {
    return (
      <div className="app-container">

        <h1>Shopping Cart</h1>

        <div className="main-container">

          <div className="products-container">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} addToCart={this.handleAddToCart}
                cartItems={this.state.cartItems} removeFromCart={this.handleRemoveFromCart} />
            ))}
          </div>

          <div className="cart-container">
            <ProductList cartItems={this.state.cartItems} />
          </div>
        </div>
      </div>
    );
  }
}

export default App;