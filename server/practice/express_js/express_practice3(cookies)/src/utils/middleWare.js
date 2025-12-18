import {users} from "../utils/constants.js"

//middleware for code repeat avoiding

export const getUserById = (req, res, next) => {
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
