export let cart = JSON.parse(localStorage.getItem("cart")) || [
    {
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 1,
        option: '1'
    },
    {
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 2,
        option: '2'
    }
]

export function saveToStorage() { localStorage.setItem('cart', JSON.stringify(cart)); }

export function removeFromCart(productId) {
    const newcart = [];

    cart.forEach((cartItem) => {
        if (cartItem.productId !== productId) {
            newcart.push(cartItem);
        }
    });
    cart = newcart;
    saveToStorage()
}

export function updateCartQuantity() {
    let cart_quantity = 0;
    cart.forEach(item => {
        cart_quantity += item.quantity;
    })
    console.log(cart);
    document.querySelector('.cart-quantity').innerHTML = cart_quantity;
}

export function updateCartSummary(){
    let cart_quantity = 0;
    cart.forEach(item => {
        cart_quantity += item.quantity;
    })
    console.log(cart);
    document.querySelector('.return-to-home-link').innerHTML = cart_quantity;
    document.querySelector('.item-count').innerHTML = `Item (${cart_quantity}):`;
}
