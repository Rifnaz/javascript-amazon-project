import { renderOrderSummary } from './checkout/OrderSummary.js'
import { renderPaymentSummary } from './checkout/PaymentSummary.js';
import { loadProdcuts, loadProdcutsFetch } from "../data/products.js";
import { loadCart } from '../data/cart.js';

Promise.all([
    loadProdcutsFetch(),
    
    new Promise((resolve) => {
       loadCart(() => {
        resolve();
       })
    })
]).then((values) => {
    console.log(values)
    renderOrderSummary();
    renderPaymentSummary();
})

// new Promise((resolve)=>{
//     loadProdcuts(() => {
//         resolve('value');
//     });
// }).then((value) => {
//     console.log(value)
//     return new Promise((resolve) => {
//        loadCart(() => {
//         resolve();
//        })
//     })
// }).then(() => {
//     renderOrderSummary();
//     renderPaymentSummary();
// });

// loadProdcuts(() => {   
//     loadCart(() => {
//         renderOrderSummary();
//         renderPaymentSummary();
//     });
// });
