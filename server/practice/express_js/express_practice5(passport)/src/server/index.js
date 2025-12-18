import express from 'express';
import routes from '../routes/route.js';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import { Strategy as LocalStrategy } from 'passport-local';
import passport from 'passport';
import { users } from '../utils/constants.js';
// import mongoose from 'm'
const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser('solosurvivor'));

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
    (username, password, done) => {
      const user = users.find((u) => u.Uname === username);

      if (!user) {
        return done(null, false, { message: 'Invalid user' });
      }

      if (user.password !== password) {
        return done(null, false, { message: 'Incorrect Password' });
      }

      return done(null, user);
    }
  )
);

// Session handling
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  const user = users.find((u) => u.id === id);
  done(null, user || false);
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

const PORT = 3000;

app.listen(PORT, () => {
  console.log('app is running on port', PORT);
});
