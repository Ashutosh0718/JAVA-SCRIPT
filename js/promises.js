const promise1 = new Promise((resolve, reject) => {
    
    let sucess=true;
    if(sucess) {
        resolve({
            username: "Ashutosh",   
            location: "India",
            Role: "Developer"
        });
    }       
    else {
        reject("Promises rejected");
        }
}); 
promise1.then((responses) => {
    console.log(responses);
}).catch((error) => {
    console.log(error);
});