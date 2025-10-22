export let cart = JSON.parse(localStorage.getItem("cart")) || [
]

export function saveToStorage(){localStorage.setItem('cart', JSON.stringify(cart));}

export function removeFromCart(productId){
    const newcart = [];

    cart.forEach((cartItem) => {
        if(cartItem.productId !== productId){
            newcart.push(cartItem);
        }
    });
    cart = newcart;
    saveToStorage()
}

export function updateCartQuantity(){
          let cart_quantity = 0 ;
        cart.forEach(item=>{
            cart_quantity += item.quantity;
        })
        console.log(cart);
        document.querySelector('.cart-quantity').innerHTML = cart_quantity
}
