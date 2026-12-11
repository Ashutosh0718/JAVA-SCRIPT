 console.log("sync start");
 for(let i = 0; i <= 10; i++) {
     console.log(i);
 }
 console.log("sync end");    
 console.log("async start");
 setTimeout(() => {
        console.log("setTimeout");   
    }, 10000);
    console.log("async end");