import {Router} from 'express'
import {getUserById} from '../utils/middleWare.js'
import {users} from "../utils/constants.js"
import { createUserValidationSchema } from '../utils/validationSchema.js';
import { validationResult, matchedData, checkSchema } from 'express-validator';
import {User} from '../mongoose/schema/user.js'
import { hashPassword } from '../utils/helper.js';
const router = Router();

router.get('/users', (req, res) => {
  console.log(req.signedCookies);
  if(req.cookies.user && req.cookies.user === "admin"){  // using cookies with access
  res.send(users);
}
else{
  res.send({message:"You are not admin...."})
}
  
});

// using params
router.get('/users/:id', (req, res) => {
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
router.get('/userss', (req, res) => {
  console.log(req.query);
  const { filter, value } = req.query;
  console.log(filter, value);
  if (filter && value) {
    res.send(users.filter((user) => user[filter].toLowerCase().includes(value)));
  }
  // res.send(users);
});


/*============================================================================================== */

// post request//and validation
router.post('/user',checkSchema(createUserValidationSchema) ,async(req, res) => {
  
 const result = validationResult(req);
 console.log(result);
 
  // console.log(req['express-validator#contexts']);
 if (!result.isEmpty()){
    return res.status(400).send({error:result.array()});
 }
  const  body  = matchedData(req);
  body.password = hashPassword(body.password);
  const newUser = new User(body);
  try{
  const savedUser = await newUser.save();
  return res.status(201).send(newUser);
  }
  catch(e){
     console.log(e);
     return res.status(400).send({message:"Invalid User"})
     
  }
  
});

/*======================================================= */
//put request

router.put('/users/:id', (req, res) => {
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
router.patch('/users/:id', (req, res) => {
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
router.delete('/users/:id',getUserById, (req, res) => {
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

export default router;