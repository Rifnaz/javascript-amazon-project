import { cart, removeFromCart, updateToCart, updateCartQuantity, updateDeliveryOption } from '../../data/cart.js';
import { getProductById } from '../../data/products.js';
import { formateCurrency } from '../utils/money.js';
import { deliveryOptions, getDeliveryOption, getDeliveryDate } from '../../data/deliveryOptions.js';
import { renderPaymentSummary } from './PaymentSummary.js';

export function renderOrderSummary() {

  let cartSummaryHTML = '';

  cart.forEach((item) => {

      const {productId, quantity, deliveryOptionId} = item;

      let matchingProduct = getProductById(productId);
      
      let deliveryDays = getDeliveryOption(deliveryOptionId).deliveryDays;

      cartSummaryHTML += `
          <div class="cart-item-container js-cart-item-container js-cart-item-${matchingProduct.id}">
              <div class="delivery-date">
                Delivery date: ${getDeliveryDate(deliveryDays)}
              </div>

              <div class="cart-item-details-grid">
                <img class="product-image"
                  src="${matchingProduct.image}">

                <div class="cart-item-details">
                  <div class="product-name">
                    ${matchingProduct.name}
                  </div>
                  <div class="product-price">
                    ${formateCurrency(matchingProduct.priceCents)}
                  </div>
                  <div class="product-quantity">
                    <span>
                      Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">${quantity}</span>
                    </span>
                    <span class="update-quantity-link link-primary js-update-link" data-product-id="${matchingProduct.id}">
                      Update
                    </span>
                    <input type="number" class="quantity-input js-quantity-input-${matchingProduct.id}" value="${quantity}">
                    <span class="save-quantity-link link-success js-save-link" data-product-id="${matchingProduct.id}">Save</span>
                    <span class="delete-quantity-link link-danger js-delete-link" data-product-id="${matchingProduct.id}">
                      Delete
                    </span>
                  </div>
                </div>

                <div class="delivery-options">
                  <div class="delivery-options-title">
                    Choose a delivery option:
                  </div>
                  ${deliveryOptionsHtml(item)}
                </div>
              </div>
            </div>`;


  });

  function deliveryOptionsHtml(cart){
    let deliveryOptionsHTML = '';

    deliveryOptions.forEach((option) => {
      const {id, deliveryDays, priceCents} = option;
      const deliveryDate = getDeliveryDate(deliveryDays);
      const price = priceCents === 0 ? 'FREE' : formateCurrency(priceCents);
      const isChecked = id === cart.deliveryOptionId ? 'checked' : '';

      deliveryOptionsHTML += `
                  <div class="delivery-option js-delivery-option" data-product-id="${cart.productId}" data-delivery-option-id="${id}">
                    <input type="radio" ${isChecked}
                      class="delivery-option-input"
                      name="delivery-option-${cart.productId}">
                    <div>
                      <div class="delivery-option-date">
                        ${deliveryDate}
                      </div>
                      <div class="delivery-option-price">
                        ${price} - Shipping
                      </div>
                    </div>
                  </div>`;
    });

    return deliveryOptionsHTML;
  }

  updateCartQuantity();

  document.querySelector(".js-order-summary").innerHTML = cartSummaryHTML;

  document.querySelectorAll(".js-delete-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      const productId = link.dataset.productId;

      removeFromCart(productId);
      document.querySelector(`.js-cart-item-${productId}`).remove();
      renderPaymentSummary();
    });
  });

  document.querySelectorAll(".js-update-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      const productId = link.dataset.productId;
      document
        .querySelector(`.js-cart-item-${productId}`)
        .classList.add("is-editing-quantity");
    });
  });

  document.querySelectorAll(".js-save-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      const productId = link.dataset.productId;
      updateQuantity(productId);
      renderPaymentSummary();
    });
  });

  document.querySelectorAll(".js-delivery-option").forEach((element)=>{
    element.addEventListener('click', ()=> {
      const {productId, deliveryOptionId} = element.dataset;

      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
      renderPaymentSummary();
    });
  });

  function updateQuantity(productId) {
      const quantityInput = document.querySelector(`.js-quantity-input-${productId}`);

      const quantity = Number(quantityInput.value) || 0;

      updateToCart(productId, quantity);

      document
        .querySelector(`.js-cart-item-${productId}`)
        .classList.remove("is-editing-quantity");

      document.querySelector(`.js-quantity-label-${productId}`).innerText = quantity;
    }
  }
