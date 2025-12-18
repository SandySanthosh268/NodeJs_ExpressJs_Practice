const add=(a,b)=>{
  return a+b;
}
let arr =["sandy","array","chan"]
console.log("add file");

// module.exports(add)
module.exports=add;
module.exports={
  array1: arr,
  func1:add
} 