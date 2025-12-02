// create-big-file.js
const fs = require("fs");

const stream = fs.createWriteStream("./big.txt");

for (let i = 0; i < 10_000; i++) {
  stream.write("This is a big file line number " + i + "\n");
}

stream.end();
console.log("big.txt created");
