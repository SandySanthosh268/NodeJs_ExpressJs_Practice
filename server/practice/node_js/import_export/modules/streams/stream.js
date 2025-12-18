const fs = require('fs');
const { buffer } = require('stream/consumers');

const readStream= fs.createReadStream('./docs/HugeFile.txt');
const writeStream= fs.createWriteStream('./docs/copyHugeFile.txt');
  
readStream.on('data',(buffer)=>{
  console.log(buffer.toString());
  
})    //this is event listerner 

readStream.on('data',(buffer)=>{
  writeStream.write(buffer);  // it will write into the file while reading the file
  console.log(buffer.toString());
  
})    //this is event listerner 

//simple way 

readStream.pipe(writeStream)