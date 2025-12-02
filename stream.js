const fs=require("fs");
const readStream=fs.createReadStream("./input.txt","utf8");

readStream.on("data",(chunk)=>{
    console.log("chunk: ",chunk);
});
readStream.on("end",()=>{
    console.log("finished reading");
})
readStream.on("err",(err)=>{
    console.log("errr: ",err);
})



const writeStream = fs.createWriteStream("./output.txt");

writeStream.write("Hello ");
writeStream.write("World!");
writeStream.end();

writeStream.on("finish", () => {
  console.log("Data written successfully");
});
