const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express=require('express')
const mongoose=require('mongoose')
const DB_PATH="mongodb+srv://anshuturkar03_db_user:Anshuturkar19@completecoding.mwnr9df.mongodb.net/minor-project?appName=completecoding";



const app=express();

app.get('/',(req,res,nextt)=>{
  res.send('student marketplace backend')
})

const PORT=3000;
mongoose.connect(DB_PATH)
  .then(()=>{
     app.listen(PORT,()=>{
     console.log(`server running at http://localhost:${PORT}`)
  })
})
  .catch((err)=>{
    console.log("Mongoose connected err",err)
})