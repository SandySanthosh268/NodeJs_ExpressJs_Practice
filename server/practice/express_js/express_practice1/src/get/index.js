import express from 'express';
import { createUserValidationSchema } from '../utils/validationSchema.js';
import {validationResult, matchedData, checkSchema} from 'express-validator'

const app = express();
const PORT = 3000;
const users = [
  { id: 1, Uname: 'sandy' },
  { id: 2, Uname: 'chan' },
  { id: 3, Uname: 'sow' },
  { id: 4, Uname: 'garce' },
  { id: 5, Uname: 'dhush' },
];

const products = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    brand: 'apple',
    price: 129999,
    storage: '256GB',
    color: 'Natural Titanium',
    rating: 4.8,
    stock: true,
    img: 'https://example.com/iphone15pro.jpg',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    price: 118999,
    storage: '256GB',
    color: 'Titanium Gray',
    rating: 4.7,
    stock: true,
    img: 'https://example.com/s24ultra.jpg',
  },
  {
    id: 3,
    name: 'OnePlus 12',
    brand: 'OnePlus',
    price: 69999,
    storage: '256GB',
    color: 'Flowy Emerald',
    rating: 4.6,
    stock: true,
    img: 'https://example.com/oneplus12.jpg',
  },
  {
    id: 4,
    name: 'Xiaomi 14 Pro',
    brand: 'Xiaomi',
    price: 59999,
    storage: '256GB',
    color: 'Black',
    rating: 4.5,
    stock: false,
    img: 'https://example.com/xiaomi14pro.jpg',
  },
  {
    id: 5,
    name: 'Google Pixel 8 Pro',
    brand: 'Google',
    price: 106999,
    storage: '128GB',
    color: 'Obsidian',
    rating: 4.7,
    stock: true,
    img: 'https://example.com/pixel8pro.jpg',
  },
  {
    id: 6,
    name: 'Realme GT 6 Pro',
    brand: 'Realme',
    price: 44999,
    storage: '256GB',
    color: 'Mirage Silver',
    rating: 4.4,
    stock: true,
    img: 'https://example.com/realmegt6pro.jpg',
  },
  {
    id: 7,
    name: 'Vivo X100 Pro',
    brand: 'Vivo',
    price: 89999,
    storage: '512GB',
    color: 'Startrail Blue',
    rating: 4.6,
    stock: false,
    img: 'https://example.com/vivox100pro.jpg',
  },
  {
    id: 8,
    name: 'Oppo Find X7',
    brand: 'Oppo',
    price: 79999,
    storage: '256GB',
    color: 'Black',
    rating: 4.5,
    stock: true,
    img: 'https://example.com/findx7.jpg',
  },
  {
    id: 9,
    name: 'iQOO 12',
    brand: 'iQOO',
    price: 52999,
    storage: '256GB',
    color: 'Legend Edition',
    rating: 4.6,
    stock: true,
    img: 'https://example.com/iqoo12.jpg',
  },
  {
    id: 10,
    name: 'Nothing Phone (2)',
    brand: 'Nothing',
    price: 44999,
    storage: '256GB',
    color: 'Dark Gray',
    rating: 4.4,
    stock: true,
    img: 'https://example.com/nothing2.jpg',
  },
];

//middleware for code repeat avoiding

const getUserById = (req, res, next) => {
  const id = parseInt(req.params.id);
  console.log(id);
  if (isNaN(id)) {
    res.send({ message: 'Bad Request ,ID INVALID' });
  }
  const userIndex = users.findIndex((user) => {
    return user.id == id;
  });
  console.log(userIndex);

  if (userIndex === -1) {
    return res.send({ message: 'User not Fount' });

  }
  req.userIndex = userIndex;
  next();
  
};
// get requests
app.get('/', (req, res) => {
  res.send('Hello Sandy...');
});
app.get('/users', (req, res) => {
  res.send(users);
});

// using params
app.get('/users/:id', (req, res) => {
  // req.params
  // console.log(req.params);
  const id = parseInt(req.params.id);
  console.log(id);
  if (isNaN(id)) {
    res.send({ message: 'Bad Request ,ID INVALID' });
  }
  const result = users.find((user) => {
    return user.id == id;
  });
  console.log(result);
  if (result) {
    return res.send(result);
  }
  return res.send({ message: 'User not Fount' });
});
//query params
app.get('/userss', (req, res) => {
  console.log(req.query);
  const { filter, value } = req.query;
  console.log(filter, value);
  if (filter && value) {
    res.send(users.filter((user) => user[filter].toLowerCase().includes(value)));
  }
  // res.send(users);
});
//product apis

app.get('/products', (req, res) => {
  res.send(products);
});

// using params

app.get('/products/:id', (req, res) => {
  // req.params
  // console.log(req.params);
  const id = parseInt(req.params.id);
  console.log(id);
  if (isNaN(id)) {
    res.send({ message: 'Bad Request ,ID INVALID' });
  }
  const result = products.find((product) => {
    return product.id == id;
  });
  console.log(result);
  if (result) {
    return res.send(result);
  }
  return res.send({ message: 'User not Fount' });
});

app.get('/product', (req, res) => {
  console.log(req.query);
  const { filter, value } = req.query;
  console.log(filter, value);
  if (filter && value) {
    res.send(products.filter((product) => product[filter].toLowerCase().includes(value)));
  }
  // res.send(users);
});
/*============================================================================================== */
//middleware
app.use(express.json());

// post request//and validation
app.post('/user',checkSchema(createUserValidationSchema) ,(req, res) => {
  
 const result = validationResult(req);
 console.log(result);
 
  // console.log(req['express-validator#contexts']);
 if (!result.isEmpty()){
    return res.status(400).send({error:result.array()});
 }
  const  body  = matchedData(req);
  const newUser = { id: users[users.length - 1].id + 1, ...body };
  users.push(newUser);
  res.status(201).send(newUser);
});

/*======================================================= */
//put request

app.put('/users/:id', (req, res) => {
  // console.log(req);
  const id = parseInt(req.params.id);
  console.log(id);
  if (isNaN(id)) {
    res.send({ message: 'Bad Request ,ID INVALID' });
  }
  const userIndex = users.findIndex((user) => {
    return user.id == id;
  });
  console.log(userIndex);

  if (userIndex === -1) {
    return res.send({ message: 'User not Fount' });
  }
  const { body } = req;
  users[userIndex] = { id: id, ...body };
  return res.status(200).send({ message: 'Update Successfully...' });
});

/*=============================================== */
//patch request
app.patch('/users/:id', (req, res) => {
  // console.log(req);
  const id = parseInt(req.params.id);
  console.log(id);
  if (isNaN(id)) {
    res.send({ message: 'Bad Request ,ID INVALID' });
  }
  const userIndex = users.findIndex((user) => {
    return user.id == id;
  });
  console.log(userIndex);

  if (userIndex === -1) {
    return res.send({ message: 'User not Fount' });
  }
  const { body } = req;
  users[userIndex] = { ...users[userIndex], ...body };
  res.sendStatus(200);
  console.log(body);
});

/*========================================================================= */
//delete request
// and using middleware
app.delete('/users/:id',getUserById, (req, res) => {
  const userIndex = req.userIndex; // -> middleware (getUserById)
  console.log("index",userIndex);
  
  // const id = parseInt(req.params.id);
  // console.log(id);
  // if (isNaN(id)) {
  //   res.send({ message: 'Bad Request ,ID INVALID' });
  // }
  // const userIndex = users.findIndex((user) => {
  //   return user.id == id;
  // });
  // console.log(userIndex);

  // if (userIndex === -1) {
  //   return res.send({ message: 'User not Fount' });
  // }
  users.splice(userIndex, 1);
  res.sendStatus(200);
});

app.listen(PORT, () => {
  console.log('app is running on port ', PORT);
});
