import fs from 'fs';

const readStream = fs.createReadStream("Notes.txt", { encoding: "utf8" });

readStream.on("data", (chunk) => {
    console.log("Data received:");
    console.log(chunk);
});

readStream.on("error", (err) => {
    console.error("Error occurred:", err);
});

const writeStream = fs.createWriteStream("output.txt");

readStream.pipe(writeStream);
