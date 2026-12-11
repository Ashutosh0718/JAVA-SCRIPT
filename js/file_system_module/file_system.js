import fs from 'fs';

// Function to read a file asynchronously
fs.watch("Notes.txt", (eventType, filename) => {
    console.log(`Event: ${eventType}`);
    console.log(`Filename: ${filename}`);
}); 
