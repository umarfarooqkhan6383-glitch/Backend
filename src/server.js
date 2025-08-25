import express from 'express';
import {db} from "./config/db.js"
// instance of express as application
// it's the starting point of our backend
// we will build routes using app
// inside that routes, we will create endpoints and controllers
// endpoints are paths that are commonly known as doors, through which
// frontend enter in the backend,
// controller are functions (async) that contains the whole business logic
// all types of layers are called in this controller function
// controller accept two common parameters (request, response)
const app = express();


// add middleware which will convert the json data from request body to
// javascript object so that we as developer can easily destructure the data from body
// as we know that json is javascript object notation which contains data in the string format
// and we cannot apply js methods on json data
// there we use express.json() middleware that auto convert json data into js object
app.use(express.json())

// zod, yup, joi, express-validator, validator

  app.post("/users", async (request, response)=>{
  // first step - accept data from frontend through request
  const {username,email,password} = request.body;
  // validation layer
  // syntactic validation , semantic validation, type validation
  // value error
  if(!username){
    response.status(422).json({status:false, message:"username is required"})
  }
   if(!email){
    response.status(422).json({status:false, message:"email is required"})
  }
   if(!password){
    response.status(422).json({status:false, message:"password is required"})
  }
  if(!email.includes("@")){
    response.status(422).json({status:false, message:"email must include @."})
  }
  // type error
  if(typeof username !== "string"){
    response.status(422).json({status:false, message:"username type is string, recieved number"})
  }
  // sanitization & Transformation
  if(username.includes("users")){
    response.status(422).json({status:false,message:"username cannot be users"})
  }
  // semantic
  if(username.length < 6){
    response.status(422).json({status: false, message:"username must be greater than 5 character"})
  }

  const user_name = username.replace("SELECT","").replace("*","").replace("FROM","").toLowerCase().trim();
 
  

  // status codes are http status codes that are meaningfull according the response
  // you can check all types of http status codes on mdn docs

  // Data Access Layer (DAL)
const isUserNameExist = await db.user.findUnique({where:{
username: user_name
}})

const isPasswordExist = await db.user.findUnique({where:{
  password
}})

if(isPasswordExist)
{
  response.status(409).json({status:false,message:`password with password ${password} already exist try another one`})
}

if(isUserNameExist){
  response.status(409).json({status:false, message:`user with name ${user_name} already exist, choose another name`})
}

const isEmailExist = await db.user.findUnique({where:{
email
}})


if(isEmailExist){
  response.status(409).json({status:false, message:`user with email ${email} already exist, choose another email`})
}

  const newUser = await db.user.create({data:{
    email: email,
    username: user_name,
    password: password
  }})

  // this response will be sent to fronend after processing the request
  response.status(200).json({status:true, message:"User created successfully.", data:newUser})
})


app.listen(3000,()=>{
  console.log(`server is running on http://localhost:3000`)
})