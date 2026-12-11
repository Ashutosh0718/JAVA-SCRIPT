function greet(username,callback) {
    console.log("Welcome ")
    setTimeout(() => {
        callback(username);
    }, 2000);
}
greet("Ashutosh", (username) => {
    console.log(username);
});
    