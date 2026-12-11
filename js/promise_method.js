const promise1 = new Promise((resolve, reject) => {
    let user = true;
    if (!user) {
        reject({
            status:"fail",
            message:"User not found"
        });
    }
    else {
        resolve({
            username: "Ashutosh",
            location: "India",
            Role: "Developer"
        });
    }
});
const promise2 = new Promise((resolve, reject) => {
    let orders = true;
    if (orders) {
        resolve({
            orderId: 12345,
            product: "Laptop",
            price: 1000
        });
    }
    else {
        reject({
            status:"fail",
            message: new Error("Order not fetched")
        });
    }
});
Promise.any([promise1, promise2])
    .then((responses) => {
        console.log(responses);
    }).catch((error) => {
        console.log(error.message);
    })                  
async function fetchData() {
    let data = await Promise.any([promise1, promise2]);
    console.log(data);
}
getData();
Promise.allSettled([promise1, promise2])
    .then((responses) => {
        console.log(responses); 
    });
