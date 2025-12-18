import express from 'express';
import routes from '../routes/route.js';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import { Strategy as LocalStrategy } from 'passport-local';
import passport from 'passport';
import { users } from '../utils/constants.js';
import mongoose from 'mongoose'
import { User } from '../mongoose/schema/user.js';
import { comparePassword } from '../utils/helper.js';
import {GoogleStrategy} from 'passport-google-oauth20'
const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser('solosurvivor'));

// mongoDB connection
mongoose.connect('mongodb://localhost/express')
.then(()=>{
   console.log("MongoDB connected");
   
})
.catch((e)=>console.log(`Error: ${e}`));

app.use(
  session({
    secret: 'romba secret',
    saveUninitialized: false,
    resave: false,
    cookie: { maxAge: 60000 * 2 },
  })
);

// Passport middleware (must come AFTER session)
app.use(passport.initialize());
app.use(passport.session());

// 🔥 FIXED PASSPORT LOCAL STRATEGY
passport.use(
  new LocalStrategy(
    { usernameField: 'Uname', passwordField: 'password' },  
    async(Uname, password, done) => {
      // const user = users.find((u) => u.Uname === username);
    try{
      const user= await User.findOne({Uname:Uname});
      if (!user) {
        return done(null, false, { message: 'Invalid user' });
      }
  
      if (comparePassword(password, user.password)) {
        return done(null, false, { message: 'Incorrect Password' });
      }
      return done(null, user);
    }catch(e){
    console.log(e);
    return done(err, false);
    
    }

    }
  )
);


passport.use(
  new GoogleStrategy(
    {
      clientID: GOOGLE_CLIENT_ID,
      clientSecret: GOOGLE_CLIENT_SECRET,
      callbackURL: 'http://www.example.com/auth/google/callback',
    },
    async function (accessToken, refreshToken, profile, done) {
      try {
        // Check if user exists
        const user = await User.findOne({ googleId: profile.id });

        if (user) {
          return done(null, user);
        }
        const email = profile.emails?.[0]?.value;

        // Create new user
        const newUser = await User.create({
          Uname: profile.displayName,
          googleId: profile.id,
        });

        return done(null, newUser); // ✅ correct
      } catch (e) {
        return done(e, null);
      }
    }
  )
);

// Session handling
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async(id, done) => {
  try{

    // const user = users.find((u) => u.id === id);
    const user = await User.findById(id)
    done(null,user)
  }catch(e){
    console.log(e);
    
  done(null, false);
  }
});

// Routes
app.use(routes);

app.get('/', (req, res) => {
  res.cookie('user', 'admin', { maxAge: 60000 * 2, signed: true });

  console.log('Session ID:', req.session.id);

  req.sessionStore.get(req.session.id, (err, sessionData) => {
    if (err) console.log(err);
    else console.log(sessionData);
  });

  res.send('Hello');
});

// Login Route
app.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);

    if (!user) {
      return res.status(401).json({ message: info?.message || 'Login failed' });
    }

    req.logIn(user, (err) => {
      if (err) return next(err);
      return res.json({ message: 'Login successful', user });
    });
  })(req, res, next);
});

app.get('/auth/google',passport.authenticate("google"),
{
  scope:[ "profile", "email"]
});
app.get('/auth/google/cb', passport.authenticate("google",{
  failureRedirect:"/"
}),(req, res)=>{
  res.send({msg: "Google Login Successfully",user: req.user})
}
)

const PORT = 3000;

app.listen(PORT, () => {
  console.log('app is running on port', PORT);
});
