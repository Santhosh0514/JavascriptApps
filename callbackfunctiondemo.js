//callback function demo
console.log("Hi");
let prices = [10000, 20000, 30000, 40000, 50000];
const newPrices = prices.filter((val)=> {
    return val>20000;
});
console.log(newPrices);
console.log("Hello");
