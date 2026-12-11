// Use CommonJS style (works without "type": "module")
const fs = require('fs').promises;

// Step 1: Write to file
fs.writeFile("notes.txt", "Initial content")
    .then(() => {
        console.log(" File created successfully");
        // Step 2: Read the file
        return fs.readFile("notes.txt", { encoding: "utf8" });
    })
    .then((data) => {
        console.log(" Data read from file:", data);
        // Step 3: Update (append) the file
        return fs.appendFile("notes.txt", "\nAppended content");
    })
    .then(() => {
        console.log(" File updated successfully");
        // Step 4: Read again to confirm update
        return fs.readFile("notes.txt", { encoding: "utf8" });
    })
    .then((updatedData) => {
        console.log(" Updated file content:", updatedData);
    })
    .catch((err) => {
        console.error(" Error occurred:", err);
    });
