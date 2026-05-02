import express from 'express';
import dotenv from 'dotenv';
dotenv.config(); 

const app = express();
const PORT = process.env.PORT;

app.get('/',(req,res) =>{
    res.send('hello world');
})
app.get('/insta',(req,res) =>{
    res.send('priiyanshu_rajput'); 
})
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})