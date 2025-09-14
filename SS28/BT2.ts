type VoidCallback = (number: number) => void
const delayCallback = (callback: VoidCallback, delay: number) => {
    setTimeout(() => {
        callback(42)
    }, delay)
}

const printFunction = (number: number): void => {
    console.log("Kết quả delay", number);
}

delayCallback(printFunction, 2000);
    