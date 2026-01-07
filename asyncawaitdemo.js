const Movieresult = () => {
    return new Promise((resolve, reject) => {
        let rating = 4.5;
        if (rating > 4) {
            resolve("Awesome Movie");
        } else {
            reject("Not Worth Watching");
        }
});
};
const result = async() => {
    try {
        const res = await Movieresult()
        console.log(res);
    }
    catch (error) {
        console.log(error);
    }
}
result();
