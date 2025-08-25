import express from 'express';
import {db} from "./config/db.js"
const app = express();

app.use(express.json())



  app.post("/users", async (request, response)=>{
  
  const {username,email,password,gender} = request.body;
  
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
  
  if(typeof username !== "string"){
    response.status(422).json({status:false, message:"username type is string, recieved number"})
  }
  
  if(username.includes("users")){
    response.status(422).json({status:false,message:"username cannot be users"})
  }

  if(username.length < 5){
    response.status(422).json({status: false, message:"username must be greater than 5 character"})
  }

  const user_name = username.replace("SELECT","").replace("*","").replace("FROM","").toLowerCase().trim();
 
  


const isUserNameExist = await db.user.findFirst({where:{
username: user_name
}})

const isPasswordExist = await db.user.findFirst({where:{
  password
}})

if(isPasswordExist)
{
  response.status(409).json({status:false,message:`password with password ${password} already exist try another one`})
}
if (password.length < 6) {
  response.status(409).json({
    status: false,
    message: "Password length should be at least 6 characters"
  });
} 
if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/.test(password)) {
  response.status(409).json({
    status: false,
    message: "Password should include uppercase, lowercase, number, and special character"
  });
} 


if(isUserNameExist){
  response.status(409).json({status:false, message:`user with name ${user_name} already exist, choose another name`})
}

const isEmailExist = await db.user.findFirst({where:{
email
}})


if(isEmailExist){
  response.status(409).json({status:false, message:`user with email ${email} already exist, choose another email`})
}

  const newUser = await db.user.create({data:{
    email: email,
    username: user_name,
    password: password,
    gender:gender
  }})

  
  response.status(200).json({status:true, message:"User created successfully.", data:newUser})
})


app.listen(3000,()=>{
  console.log(`server is running on http://localhost:3000`)
})