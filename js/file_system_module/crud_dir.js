import fs from 'fs'

fs.mkdir("./myfolder", (err) => {
    if (err) {
        console.log(err);
        return;
    }                   
    console.log("folder created successfully"); 
}); 

fs.mkdir("./myfolder/myfolder2/myfolder3",{recursive: true}, (err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log("Subfolder created successfully");
});