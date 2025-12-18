export const createUserValidationSchema = {
  Uname: {
    notEmpty: {
      errorMessage: 'User Name must not be empty',
    },
    isLength:{
      options:{min:3, max:12},
      errorMessage:"User Name Length requirements not met"
    },
    isString:{
      errorMessage:"User Name Must be String"
    }
  },
  password: {
    notEmpty: {
      errorMessage: 'Password must not be empty',
    },
  },
};