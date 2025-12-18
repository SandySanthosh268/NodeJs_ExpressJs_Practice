const http = require('http')
//creating server
const server = http.createServer((req,res)=>{
  console.log("Request Made");
  console.log(req.url);
  console.log(req.method); 
  //plain text page
  // res.setHeader('Content-Type','text/plain');
  //response is html page 
  res.setHeader('Content-Type','text/html');
  res.write('<h1>Hiii</h1>')
  // res.write('hello Sandy..')
  res.end()
  
  
});

server.listen(3000,'localhost', ()=>{
  console.log("server is listening...");
  
})