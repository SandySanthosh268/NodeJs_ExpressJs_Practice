import express from 'express';
import routes from '../routes/route.js'
const app = express();

//middleware
app.use(express.json());// external node middleware
app.use(routes);
//port
const PORT = 3000;

app.listen(PORT, () => {
  console.log('app is running on port ', PORT);
});
