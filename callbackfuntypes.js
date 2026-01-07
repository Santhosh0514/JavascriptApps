// Anonymous functon
let prices = [20000, 30000, 50000, 40000];
const newprices = prices.map((val)=>{
    return val - 5000;
});
console.log(newprices);
// callback function as named function
function pushpa(val){
    console.log("Thaggedhe leyy");
}
function panindiamovie(sukumarmovie){
    return sukumarmovie;
}
panindiamovie(pushpa());