import React, { Component } from "react";
import "../App.css";

class ProductList extends Component {

  render() {
    const { cartItems, coupon , totalPrice, applyCoupon} = this.props;

    return (
      <div className="product-list">

        <h2>Added Product List</h2>
        <hr />

        <ul>
          {cartItems.map((item) => (
            <li key={item.id}>
              <span>{item.name}</span>
              <span>x{item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </li>
          ))}
        </ul>
        <hr />
        
        <div>
          <span>Coupon</span>
          <select value={coupon} onChange={(e) => applyCoupon(e)} >
          <option value={0}>None</option>
          <option value={15}>OFFER15 (15% off)</option>
          <option value={20}>OFFER20 (20% off)</option>
        </select>
        </div>
        <hr />
        <span>SubTotal: {totalPrice}</span>

      </div>
    );
  }
}

export default ProductList;