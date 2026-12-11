import fs from 'fs';
console.log("synchronous task");
setTimeout(() => {
    console.log("setTimeout task"); // timer phase
},2000);
setInterval(() => {      
    console.log("setInterval task");        // pending phase

},2000);
// Microtask queue
// nextTick queue
fs.writeFile('test.txt', 'Hello World', (err) => {      
    if (err) this.throw(err);{
        console.log("file has been written successfully");  // ideal,prepare phase

    }
})
setImmediate(() => {    
        console.log("setImmediate task"); //call phase
    })       

console.log("Another Synchronous task") // check phase // close phase
setTimeout(() => {
    console.log("setTimeout task 2"); // timer phase
}, 0);
setImmediate(() => {
    console.log("setImmediate task 2"); // call phase
})  
Promise.resolve().then(() => {
    console.log("Promise resolved"); // microtask queue
})  

process.nextTick(() => {
    console.log("nextTick task"); // nextTick queue
})