import express from 'express';
import routes from '../routes/route.js'
import cookieParser from 'cookie-parser'
import session from 'express-session'

const app = express();

//middleware
app.use(express.json());// external node middleware
app.use(cookieParser("solosurvivor")); // declared secret string ....
app.use(session({ // session declaration
  secret: "romba secret",
  saveUninitialized: false, // it helped for it only trigger for changes here to save
  resave: false,
  cookie: {
    maxAge: 60000*2 
  }
}))
app.use(routes);
//port
const PORT = 3000;
app.get("/",(req,res)=>{
  res.cookie("user", "admin",{maxAge: 60000*2, signed:true});// cookies declaration
  console.log(req.session.id);
  req.sessionStore.get(req.session.id,(err, sessionData)=>{
    if(err){
      console.log(err);
      
    }
    else{
      console.log(sessionData);
      
    }
  })
  
  res.send("Hello")
})

app.listen(PORT, () => {
  console.log('app is running on port ', PORT);
});
