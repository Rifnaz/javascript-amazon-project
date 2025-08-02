import { renderOrderSummary } from './checkout/OrderSummary.js'
import { renderPaymentSummary } from './checkout/PaymentSummary.js';
import { loadProdcuts } from "../data/products.js";

//import '../data/cart-class.js';
//import '../data/backend-practice.js';

loadProdcuts(() => {   
    renderOrderSummary();
    renderPaymentSummary();
});
