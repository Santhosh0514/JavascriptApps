//Loops in Js
//For Loop
for (let i = 1; i < 10; i++) {
    console.log("i value is: " + i);
}
//While Loop
let j = 1;
while (j < 10) {
    console.log("j value is: " + j);
    j++;
}
// Do-While Loop
let k = 1;
do {
    console.log("k value is: " + k);
    k++;
} while (k < 10);
// Loops in Advanced JS(ES-6)
// for...in Loop
// for...of Loop
// These loops are used to get itereables (arrays, object, string);
// Example of for...in with Object
let pnames = ["poco", "samsung", "apple"];
for (let names in pnames) {
    console.log(names);
}
let einfo = {
    eid: 1001,
    ename: "John",
    esalary: 50000
};
for (let emp in einfo) {
    console.log(einfo[emp]);
};
let collegename = "Vignan";
for(let char of collegename) {
    console.log(char);
};
