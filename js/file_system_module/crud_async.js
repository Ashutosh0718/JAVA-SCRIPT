import fs from 'fs';

fs.writeFile("notes.txt", "Elce", (err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log("File created successfully");
});

fs.readFile("notes.txt", { encoding: "utf8" }, (err, data) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log("data read from file:", data);
});


fs.appendFile("notes.txt", "Hello world.js", (err) => {     
    if (err) { 
        console.log(err);
        return;
    }   
 console.log("Data appended successfully");
});
fs.rm("notes.txt", (err) => {
    if (err) {
        console.log(err);
        return;
    }           
 console.log("File deleted successfully");
}); 