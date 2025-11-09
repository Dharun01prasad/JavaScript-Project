import { products } from '../data/products.js'
import { cart, removeFromCart, updateCartSummary } from '../data/cart.js'
import { deliveryOptions, dateFormat } from '../data/deliveryOptions.js'
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js"
updateCartSummary();
const today = dayjs();
let value = ''
let itemPrice;
function generateCheckoutPage() {
    value = '';
    itemPrice = 0;
    products.forEach(Item => {
        cart.forEach(cartItem => {
            let delivery;
            if (cartItem.productId === Item.id) {
                itemPrice += Item.priceCents * cartItem.quantity;
                deliveryOptions.forEach((options) => {
                    if (options.option === cartItem.option) {
                        delivery = options;
                        console.log(delivery);
                    }
                })
                value += `<div class="cart-item-container js-cart-item-${Item.id}">
            <div class="delivery-date js-delivery-date-${Item.id}">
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
                  <input type="radio" checked class="delivery-option-input" data-date="7" data-id = ${Item.id} data-option = '1'
                    name="delivery-option-${Item.id}" ${cartItem.option === '1' ? "checked" : ''}>
                  <div>
                    <div class="delivery-option-date">
                      ${dateFormat(today, 7)}
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio" class="delivery-option-input" data-date="3" data-id = ${Item.id} data-option = '2'
                    name="delivery-option-${Item.id}" ${cartItem.option === '2' ? 'checked' : ''}>
                  <div>
                    <div class="delivery-option-date">
                      ${dateFormat(today, 3)}
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio" class="delivery-option-input" data-date="1" data-id = ${Item.id} data-option = '3'
                    name="delivery-option-${Item.id}" ${cartItem.option === '3' ? 'checked' : ''}>
                  <div>
                    <div class="delivery-option-date">
                      ${dateFormat(today, 1)}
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
    if(value){
        document.querySelector('.order-summary').innerHTML = value;
    }
    else{
        document.querySelector('.order-summary').innerHTML = `<div class="empty-message">
            <div>
              Empty Cart!
            </div>
            <div>
              <a href="amazon.html">Click here to add Items</a>
            </div>
          </div>`;
    }
   
}

function updateSummaryMoney() {
    let shippingPrice = 0;
    let itemPrice = 0;

    cart.forEach(cartItem => {
        const product = products.find(p => p.id === cartItem.productId);
        if (product) itemPrice += product.priceCents * cartItem.quantity;
    });

    const selectedRadios = document.querySelectorAll('.delivery-option-input:checked');
    selectedRadios.forEach(selected => {
        const match = deliveryOptions.find(opt => opt.option === selected.dataset.option);
        if (match) shippingPrice += match.price;
    });

    document.querySelector(".js-item-money").innerHTML = `$${(itemPrice / 100).toFixed(2)}`;
    document.querySelector(".js-shipping-money").innerHTML = `$${(shippingPrice / 100).toFixed(2)}`;
    document.querySelector(".js-before-tax-money").innerHTML = `$${((shippingPrice + itemPrice) / 100).toFixed(2)}`;
    document.querySelector(".js-after-tax-money").innerHTML = `$${((shippingPrice + itemPrice) / 1000).toFixed(2)}`
    document.querySelector(".js-total-money").innerHTML = `$${(((shippingPrice + itemPrice) * 1.1) / 100).toFixed(2)}`;
}

function attachEventListeners() {
    document.querySelectorAll('.delivery-option-input').forEach(radio => {
        radio.addEventListener('change', () => {
            const dateContainer = document.querySelector(`.js-delivery-date-${radio.dataset.id}`);
            dateContainer.innerHTML = `Delivery date: ${(today.add(radio.dataset.date, "days")).format('dddd, MMM D')}`;

            cart.forEach(cartItem => {
                if (cartItem.productId === radio.dataset.id) {
                    cartItem.option = radio.dataset.option;
                }
            });

            updateSummaryMoney();
        });
    });

    document.querySelectorAll('.delete-quantity-link').forEach(link => {
        const id = link.dataset.productId;
        link.addEventListener('click', () => {
            document.querySelector(`.js-cart-item-${id}`).remove();
            removeFromCart(id);
            generateCheckoutPage();
            attachEventListeners();
            updateSummaryMoney();
            updateCartSummary();
            if(cart.length === 0){
                document.querySelector(".order-summary").innerHTML = '<div class="empty-message">Empty Cart!<br><a href="amazon.html">Click here to add Items</a></div>'
            }
        });
    });
}

generateCheckoutPage();
attachEventListeners();
updateSummaryMoney();

document.querySelectorAll('.delivery-option-input').forEach(radio => {
    radio.addEventListener('change', () => {
        updateSummaryMoney(radio);
    });
})