// using bind method
const movieinfo = {
    heroName: "Vijay Devarakonda",
    VillainName:"devdas shetty",
    moviedetails: function(){
        return this.heroName+" "+ this.VillainName;
    }
}
const bahubali = {
    heroName: "Prabhas",
    VillainName: "Rana"
}
const movieresult = movieinfo.moviedetails.bind(bahubali);
console.log(movieresult());

