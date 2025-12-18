import { Router } from 'express';
import {products} from '../utils/constants.js'
const router = Router();

/*================================================================= */
//product apis

router.get('/products', (req, res) => {
  req.session.visited = true;
  console.log(req.session.id);
  
  res.send(products);
});

// using params

router.get('/products/:id', (req, res) => {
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

router.get('/product', (req, res) => {
  console.log(req.query);
  const { filter, value } = req.query;
  console.log(filter, value);
  if (filter && value) {
    res.send(products.filter((product) => product[filter].toLowerCase().includes(value)));
  }
});

export default router;