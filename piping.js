const fs = require("fs");

const readStream = fs.createReadStream("./big.txt");
const writeStream = fs.createWriteStream("./copy-big.txt");

readStream.pipe(writeStream);

writeStream.on("finish", () => {
  console.log("Piping completed!");
});
