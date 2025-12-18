let variable=setInterval(()=>{
   console.log("from time Intervel");
   
},2000)
setTimeout(()=>{
console.log("from timeOut");
clearInterval(variable); // it wil break the intervel function 

},4000)

console.log(global);
// it will return whole functions 
console.log(__dirname);
//return directry path
console.log(__filename);
//return filename 

