function buttonResult() {
    alert("HI");
}
let button = document.getElementById("demo");
button.addEventListener("click", buttonResult);
//alert using arrow function
let button2 = document.getElementById("id");
button2.addEventListener("click", () => {
    alert("Hello");
});
//mouse over and mouse out
let h2 = document.getElementById("sample");
const mouseover = () => {
    h2.style.Color = "blue";
};
const mouseout = () => {
    h2.style.Color = "";
};
h2.addEventListener("mouseover", mouseover);
h2.addEventListener("mouseout", mouseout);
