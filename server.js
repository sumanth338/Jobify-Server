import express from 'express';
import * as dotenv from 'dotenv';
dotenv.config();
const app = express();
import morgan from 'morgan';
import jobRouter from './routes/jobRouter.js';


if(process.env.NODE_ENV === 'development'){
    app.use(morgan('dev'))
}
app.use(express.json())


app.get('/', (req, res)=>{
    res.send("i am working")
})

app.post('/',(req, res)=>{
    console.log(req.body)
    res.json({message:"Data Received", data:req.body})
})

app.use('/api/v1/jobs',jobRouter)

app.use('*',(req,res)=>{
    res.status(404).json({message:"Route not found"})
})

app.use((err,req,res,next)=>{
    console.log(err)
    res.status(500).json({message:"Something went wrong, please try again"})
})

const port = process.env.PORT || 3000;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})