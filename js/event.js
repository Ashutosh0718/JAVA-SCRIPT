import EventEmitter from "node:events";
const emitter = new EventEmitter();
emitter.on("OrderedPlaced", () => {
  console.log("Order placed:");
});
// troigger the event        
emitter.emit("OrderedPlaced",("iphone 14 pro max"))
        