//Promise demo
const movierating = new Promise((resolve, reject) => {
    let rating = 3.5;
    if (rating > 4) {
        resolve("Good Movie");
    } else {
        reject("Waste of Time");
    }
})
// to call promise
movierating.then((result) => {
    console.log(result);
}).catch((result)=>{
    console.log(result);
});