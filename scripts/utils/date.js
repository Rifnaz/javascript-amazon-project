import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

export function isWeekend(date) {
    const day = dayjs(date).day();

    return day === 0 || day === 6;
}

export function getDay(date){
    const day = dayjs(date).day();

    const dayArray = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    return dayArray[day];
}