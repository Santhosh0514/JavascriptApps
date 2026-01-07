//multi-line string
let dese = `Top College in AP
more recruitments
more activities`;
console.log(dese);
//String interpolation
let firstname = "Santhosh";
let lastname = "Munipalli";
console.log(`${firstname} ${lastname}`);
//Array destructing 
let pnames = ["realme","LG","Vivo"]
let [Brand1,Brand2,Brand3] = pnames;
console.log(Brand1);
console.log(Brand2);
console.log(Brand3);
//object de-structing
const movieinfo = {
    moviename: "Inception",
    director: "Christopher Nolan",
    producer: "Emma Thomas"
};
let {moviename,director,producer} = movieinfo;
console.log(moviename);
