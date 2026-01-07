//api calling logic using async await
const getdetails = async () => {
// request data gathering logic
    let userid = document.getElementById("userid").value;
    let para = document.getElementById("simple");
    let result = document.getElementById("sample");
    //validation logic
    if(userid==""){
        alert("Please enter a user id");
        return;
    }
    para.style.display = "block";
    //business logic
    try {
        const [userres,postres] = await Promise.all([
            fetch(`https://jsonplaceholder.typicode.com/users/${userid}`),
            fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userid}`)
        ]);
        const userData = await userres.json();
        const postData = await postres.json();
        result.innerHTML = `
        <h3>${Userdata.name}</h3>
        <p>${userData.email}</p>
        <h3>Posts</h3>
        <ul>
        ${postData.map((item)=>`<li>${item.title}</li>`)}
        </ul>`;
        
    }   catch (error) {
        result.innerHTML = "<h3>Something went Wrong</h3>";
    }
};