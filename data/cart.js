export let cart;

loadFromStorage();

export function loadFromStorage(){
  cart = JSON.parse(localStorage.getItem("cart")) || [];
}

function saveToStorage(){
    localStorage.setItem("cart", JSON.stringify(cart));

    let cartQuantity = 0;

    cart.forEach((item) => {
      cartQuantity += item.quantity;
    });

    localStorage.setItem("cartQuantity", cartQuantity);

    updateCartQuantity();
}

export function addToCart(productId, quantity){

    let matchingItem = getCartItemByProductId(productId);
    const deliveryOptionId = '1';

    if(matchingItem)
      matchingItem.quantity += quantity;
    else
      cart.push({productId, quantity, deliveryOptionId});

    saveToStorage();
}

export function updateToCart(productId, quantity){

    cart.forEach((item) => {
      if(productId === item.productId) {
        item.quantity = quantity;
      }
    });        

    saveToStorage();
}


export function updateCartQuantity(){
    const quntity = Number(localStorage.getItem("cartQuantity")) || 0;

    const cartElm = document.querySelector(".js-cart-quantity");
    const checkoutElm = document.querySelector('.js-checkout-items');
    const paymentSummaryitemsElm = document.querySelector('.js-payment-summary-cart-items');

    if(cartElm)
      cartElm.innerText = quntity;

    if(checkoutElm)
      checkoutElm.innerText = `${quntity} item${quntity === 1 ? '' : 's'}`;

    if(paymentSummaryitemsElm)
      paymentSummaryitemsElm.innerText = quntity;
}

export function removeFromCart(productId){
  const newCart = [];

  cart.forEach((item) =>{
    if(item.productId !== productId) {
      newCart.push(item);
    }
  });

  cart = newCart;

  saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  
  let matchingItem = getCartItemByProductId(productId);

  matchingItem.deliveryOptionId = deliveryOptionId;

  saveToStorage();
}

export function getCartItemByProductId(productId){
  let matchingItem;

  cart.forEach((item) => {
    if (item.productId === productId) {
      matchingItem = item;
    }
  });

  return matchingItem;
}

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
    console.log(xhr.response)
    fun();
  });

  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}