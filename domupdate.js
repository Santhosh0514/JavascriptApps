//to update dom 
document.getElementById("demo").innerHTML = "Top College in AP";
// to change style
document.getElementById("sample").style.color = "blue";
const text = document.createElement("h2");
text.innerText = ("Welcome to CSE");
text.style.color = "green";
text.style.backgroundColor = "lightgrey";
document.body.appendChild(text);
document.getElementById("demo").setAttribute("class","democlass")