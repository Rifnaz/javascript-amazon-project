import { renderOrderSummary } from "../../scripts/checkout/OrderSummary.js";
import { cart, loadFromStorage } from "../../data/cart.js";
import { loadProdcuts, loadProdcutsFetch } from "../../data/products.js";

describe('test suite: renderOrderSummay', () => {

    const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
    const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';

    beforeAll((done) => {
        loadProdcutsFetch().then(() => {
            done();
        });
    });

    beforeEach(() => {
        spyOn(localStorage, 'setItem');

        document.querySelector('.js-test-container').innerHTML = `
        <div class="js-order-summary"></div>
        <div class="js-payment-summary"></div>`;

        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
                productId: productId1,
                quantity: 2,
                deliveryOptionId: '1'
            }, {
                productId: productId2,
                quantity: 1,
                deliveryOptionId: '1'
            }]);
        });
        loadFromStorage();
        renderOrderSummary();
    })

    it('displays the cart', () => {       

        expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(2);

        expect(Number(document.querySelector(`.js-quantity-label-${productId1}`).innerText)).toEqual(2);

        expect(Number(document.querySelector(`.js-quantity-label-${productId2}`).innerText)).toEqual(1);

        document.querySelector('.js-test-container').innerHTML = ``;
    });

    it('removes a prodcut', () => {
        
        document.querySelector(`.js-delete-link[data-product-id="${productId1}"]`).click();

        expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(1);

        expect(document.querySelector(`.js-cart-item-${productId1}`)).toEqual(null);
        expect(document.querySelector(`.js-cart-item-${productId2}`)).not.toEqual(null);

        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual(productId2);

        document.querySelector('.js-test-container').innerHTML = ``;

    });
});