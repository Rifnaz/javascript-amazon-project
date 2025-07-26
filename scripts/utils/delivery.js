import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryOptions } from '../../data/deliveryOptions.js';

  
  export function getDeliveryOption(optionId) {
    let deliveryOption;

    deliveryOptions.forEach((option) => {
        if (option.id === optionId) {
            deliveryOption = option;
        }
    });

    return deliveryOption;
  }

  export function getDeliveryDate(days){
    return dayjs().add(days, 'days').format('dddd, MMMM D');
  }