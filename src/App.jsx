import React, { Component } from "react";
import products from "./data";
import ProductCard from "./components/ProductCard";
import ProductList from "./components/ProductList";
import "./App.css";

class App extends Component {

  constructor(props) {
    super(props);

    this.state = {
      cartItems: [],
      coupon: 0,
      totalPrice: 0
    };
  }

  handleAddToCart = (productObject) => {
    this.setState((prev) => {
      const exist = prev.cartItems.some(item => item.id === productObject.id);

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
    }, () => {
    this.handleTotal(this.state.cartItems, this.state.coupon); //callback ensures that handleTotal() runs after the cart state has been updated.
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
        )
      }
    }, () => {
      this.handleTotal(this.state.cartItems, this.state.coupon); //callback ensures that handleTotal() runs after the cart state has been updated.
    })
  }

  handleCouponChange = (event) => {
    const selectedCoupon = Number(event.target.value);
    this.setState({
      coupon: selectedCoupon
    })

    this.handleTotal(this.state.cartItems, selectedCoupon);
  }

  handleTotal = (newCart, tempCoupon) => {
    const total = newCart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const discount = total * (tempCoupon / 100);

    this.setState({
      totalPrice: total - discount
    });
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
            <ProductList cartItems={this.state.cartItems} coupon={this.state.coupon} 
            applyCoupon={this.handleCouponChange} totalPrice={this.state.totalPrice}/>
          </div>
        </div>
      </div>
    );
  }
}

export default App;

//some() return either true or false but find() return an object or element
// In a class component, you can pass a callback as the second argument to setState(). The callback executes after React has updated the state and committed the update.