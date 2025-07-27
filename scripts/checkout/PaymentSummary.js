import { cart, updateCartQuantity } from "../../data/cart.js";
import { getProductById } from "../../data/products.js";
import { getDeliveryOption } from '../../data/deliveryOptions.js';
import { formateCurrency } from '../utils/money.js';

export function renderPaymentSummary(){

    let productPriceCents = 0;
    let shippingPriceCents = 0;

    cart.forEach((item) => {
        const {productId, quantity, deliveryOptionId} = item;

        let matchingProduct = getProductById(productId);
        productPriceCents += matchingProduct.priceCents * quantity;

        let deliveryOption = getDeliveryOption(deliveryOptionId);
        shippingPriceCents += deliveryOption.priceCents;

    });

    const totalBeforeTaxtCents = productPriceCents + shippingPriceCents;
    const taxCents = totalBeforeTaxtCents * 0.1;

    const totalCents = totalBeforeTaxtCents + taxCents;

    const paymentSummaryHTML = `
        <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (<span class="js-payment-summary-cart-items"></span>):</div>
            <div class="payment-summary-money">${formateCurrency(productPriceCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">${formateCurrency(shippingPriceCents)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">${formateCurrency(totalBeforeTaxtCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">${formateCurrency(taxCents)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">${formateCurrency(totalCents)}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>`;

    document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;
    updateCartQuantity();

}
