const express = require('express')
const app = express()

app.listen(3000)
//middleware  
app.use((req,res,next)=>{
  console.log("request received...1");
  console.log(req.host);
  console.log(req.path);
  console.log(req.method);
  
  next();// its move to next process 
})
app.get('/',(req,res)=>{ 
  // res.send('hello Sandy');
  // res.send('<h1>SANDY</h1>')
  // res.status(200).send('<h1>SANDY</h1>')
  res.sendFile('./htmlFiles/index.html',{root:__dirname});
})
//this is return html page 
app.get('/join',(req,res)=>{
  res.sendFile('./htmlFiles/join.html',{root:__dirname});
})
app.use((req,res,next)=>{
  console.log("request received...2");
  // console.log(req.host);
  // console.log(req.path);
  // console.log(req.method);
  
  next();// its move to next process 
})
//redirect code ,it will redirect another path ,not a actual path 
app.get('/joinus',(req,res)=>{
  res.redirect('/join');
})

// note ,it must declared in last of the code 
app.use((req,res)=>{
  res.sendFile('./htmlFiles/notFound.html',{root:__dirname})
})


//  Browser -> Request -> Server (Middleware) -> Response -> Browser 


// external middleware library or third party

// morgan library