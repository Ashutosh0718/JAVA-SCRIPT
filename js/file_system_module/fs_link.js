import fs from 'fs'

fs.link("notes.txt", "notes_link.txt", (err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log("Symbolic link created successfully");
});

fs.rename("config.txt", "notes.txt", (err) => {
    if (err) {
        console.log(err);+
        return
    }
    console.log("File renamed successfully");
});

