// request data gathering logic
let btn = document.getElementById("demo");
let Clickresult = document.getElementById("simple");
let triggerres = document.getElementById("sample");

// business logic
let clickcount = 0;
let triggercount= 0;
// debounce method logic
function debounce(fn, delay){
    let timer;
    return function(){
        clearTimeout(timer);
        timer = setTimeout(()=>{
            fn();
        },delay);
    }
}
const debounceResult = debounce(()=>{
    triggercount++;
    triggerres.innerHTML = ` triggered ${triggercount}`;
},1000)
btn.addEventListener("click",() =>{
    clickcount++;
    Clickresult.innerHTML = `user entered characters ${clickcount}`
    debounceResult()
})
