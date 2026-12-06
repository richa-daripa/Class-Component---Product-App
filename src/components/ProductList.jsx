import React, { Component } from "react";
import "../App.css";

class ProductList extends Component {

  render() {
    const { cartItems } = this.props;

    return (
      <div className="product-list">

        <h2>Added Product List</h2>
        <hr />

        <ul>
          {cartItems.map((item) => (
            <li key={item.id}>
              <span>{item.name}</span>
              <span>x{item.quantity}</span>
              <span>₹{item.price}</span>
            </li>
          ))}
        </ul>

      </div>
    );
  }
}

export default ProductList;