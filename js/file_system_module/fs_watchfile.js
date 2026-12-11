import fs from 'fs';

const watcher = fs.watch("Notes.txt", (current, previous) => {  
  console.log(current);
  console.log(previous);
})   

setTimeout(() => {  
    watcher.close();            
}, 3000)