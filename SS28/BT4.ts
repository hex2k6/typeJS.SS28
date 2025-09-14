type NumberCallback = (value: number) => void 
const displayNumbers = (callback: NumberCallback, delay: number) => {
    let count = 1;
    setInterval(() => {
        callback(count);
        count++;
    }, delay)
}

const printCount = (value: number):void => {
    console.log("Phần tử: ", value);
}

displayNumbers(printCount, 1000);