import fs from 'fs'


fs.writeFileSync("notes text","hello world")

const data = fs.readFileSync("notes text",{encoding:"utf8"})
console.log(data)

fs.appendFileSync("notes text","Hello world.js")


//delete
fs.rmSync("notes text")