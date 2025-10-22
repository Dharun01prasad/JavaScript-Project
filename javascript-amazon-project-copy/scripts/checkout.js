import { products } from '../data/products.js'
import { cart, removeFromCart } from '../data/cart.js'
let value = ''
products.forEach(Item => {
    cart.forEach(cartItem => {
        if (cartItem.productId === Item.id) {
            value += `<div class="cart-item-container js-cart-item-${Item.id}">
            <div class="delivery-date">
              Delivery date: Wednesday, June 15
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src=${Item.image}>

              <div class="cart-item-details">
                <div class="product-name">
                  ${Item.name}
                </div>
                <div class="product-price">
                  $${(Item.priceCents / 100).toFixed(2)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary" data-product-id = ${Item.id}>
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>

                <div class="delivery-option">
                  <input type="radio" class="delivery-option-input"
                    name="delivery-option-${Item.id}">
                  <div>
                    <div class="delivery-option-date">
                      Tuesday, June 21
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio" checked class="delivery-option-input"
                    name="delivery-option-${Item.id}">
                  <div>
                    <div class="delivery-option-date">
                      Wednesday, June 15
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio" class="delivery-option-input"
                    name="delivery-option-${Item.id}">
                  <div>
                    <div class="delivery-option-date">
                      Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>`
        }
    })
})

document.querySelector('.order-summary').innerHTML = value;
document.querySelectorAll('.delete-quantity-link').forEach(link=>{
    let id = link.dataset.productId;
    link.addEventListener('click', (link)=>{
        console.log(id);
        document.querySelector(`.js-cart-item-${id}`).remove();
        removeFromCart(id);
    })
})
