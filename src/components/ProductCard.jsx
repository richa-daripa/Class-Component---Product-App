import React, { Component } from "react";
import "../App.css";

class ProductCard extends Component {

    render() {
        const { product, addToCart, cartItems, removeFromCart } = this.props;

        const cartProduct = cartItems.find(item => item.id === product.id);

        return (
            <div className="product-card">

                <h3>{product.name}</h3>

                <p className="product-price">
                    ₹{product.price}
                </p>
                {
                    cartProduct ? (
                        <div className="quantity-controls">
                            <button onClick={()=>removeFromCart(product.id)}>-</button>
                            <span>{cartProduct.quantity}</span>
                            <button onClick={() => addToCart(product)}>+</button>
                        </div>
                    ) : (
                        <button className="add-button" onClick={() => addToCart(product)}>
                            Add
                        </button>
                    )
                }
            </div>
        );
    }
}

export default ProductCard;