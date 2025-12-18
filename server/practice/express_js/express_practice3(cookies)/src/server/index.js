import express from 'express';
import routes from '../routes/route.js'
import cookieParser from 'cookie-parser'
const app = express();

//middleware
app.use(express.json());// external node middleware
app.use(cookieParser("solosurvivor")); // declared secret string ....
app.use(routes);
//port
const PORT = 3000;
app.get("/",(req,res)=>{
  res.cookie("user", "admin",{maxAge: 60000*2, signed:true});// cookies declaration
  res.send("Hello")
})

app.listen(PORT, () => {
  console.log('app is running on port ', PORT);
});
