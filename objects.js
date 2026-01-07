// // objects in js
// const movieinfo = {
//   title: "Inception",
//   director: "Christopher Nolan",
//   hero:"leaonardo dicaprio",
// }
// //how to get 
// console.log(movieinfo.director); // Christopher Nolan
// console.log(movieinfo["title"]);// Inception
// // to get all keys using loop
// for (let info in movieinfo) {
//   console.log(movieinfo[info]); // title, director, genre
// }
// //es6 + new features
// //object.keys()
// Object.keys(movieinfo).forEach((key) => {
//     console.log(key);    
// });
// // to get only values
// Object.values(movieinfo).forEach((value) => {
//     console.log(value);    
// });
// // to get both keys and values
// Object.entries(movieinfo).forEach((entry) => {
//     console.log(entry[0],+" "+ entry[1]);    
// });
// // for of
// for (let [info, infoValue] of Object.entries(movieinfo)) {
//     console.log(info + " " + infoValue);
// }
// nested object
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
// cart object
const placedOrder = {
    products: [
        { pId: 1, pName: "Laptop", price: 50000, quantity: 1 },
        { pId: 2, pName: "Mouse", price: 500, quantity: 2 }],
        shippingAddress: {
            street: "vignan college",
            city: "vadlamudi",
            state: "AP",
            pincode: "522213"
        },
        userinfo: {
            name: "santhosh",
            mobile: "6309763805",
    }
};
console.log(placedOrder.userinfo.name); // santhosh