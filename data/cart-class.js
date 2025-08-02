class Cart {

    constructor(localStorageKey) {
        this.#localStorageKey = localStorageKey;
        this.#loadFromStorage();
    }

    cartItems;
    #localStorageKey;

    #loadFromStorage() {
        this.cartItems = JSON.parse(localStorage.getItem(`cart-${this.#localStorageKey}`)) || [];
    }

    saveToStorage() {
        localStorage.setItem(`cart-${this.#localStorageKey}`, JSON.stringify(this.cartItems));

        let cartQuantity = 0;

        this.cartItems.forEach((item) => {
            cartQuantity += item.quantity;
        });

        localStorage.setItem(`cartQuantity-${this.#localStorageKey}`, cartQuantity);

        this.updateCartQuantity();
    }

    addToCart(productId, quantity) {
        let matchingItem = this.getCartItemByProductId(productId);
        const deliveryOptionId = "1";

        if (matchingItem) matchingItem.quantity += quantity;
        else this.cartItems.push({ productId, quantity, deliveryOptionId });

        this.saveToStorage();
    }

    updateToCart(productId, quantity) {
        this.cartItems.forEach((item) => {
            if (productId === item.productId) {
                item.quantity = quantity;
            }
        });

        this.saveToStorage();
    }

    updateCartQuantity() {
        const quntity = Number(localStorage.getItem(`cartQuantity-${this.#localStorageKey}`)) || 0;
        const cartElm = document.querySelector(".js-cart-quantity");
        const checkoutElm = document.querySelector(".js-checkout-items");
        const paymentSummaryitemsElm = document.querySelector( ".js-payment-summary-cart-items");

        if (cartElm) cartElm.innerText = quntity;

        if (checkoutElm)
            checkoutElm.innerText = `${quntity} item${quntity === 1 ? "" : "s"}`;

        if (paymentSummaryitemsElm) 
            paymentSummaryitemsElm.innerText = quntity;
    }

    removeFromCart(productId) {
        const newCart = [];

        this.cartItems.forEach((item) => {
            if (item.productId !== productId) {
                newCart.push(item);
            }
        });

        this.cartItems = newCart;
        this.saveToStorage();
    }

    updateDeliveryOption(productId, deliveryOptionId) {
        let matchingItem = this.getCartItemByProductId(productId);
        matchingItem.deliveryOptionId = deliveryOptionId;

        this.saveToStorage();
    }

    getCartItemByProductId(productId) {
        let matchingItem;

        this.cartItems.forEach((item) => {
            if (item.productId === productId) {
                matchingItem = item;
            }
        });

        return matchingItem;
    }
}

const cart = new Cart('oop');
const businessCart = new Cart('business');

console.log(cart);
console.log(businessCart);
