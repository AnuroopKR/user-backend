const express=require("express")
const mongoose=require("mongoose")
const dotenv=require("dotenv")
const route=require("./route")
const cors=require ("cors")

const app=express()

const corsOptions = {
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST'],
}; 

app.use(cors())
app.use(express.json())

app.use(express.urlencoded({ extended: true }));


dotenv.config()
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("mongodb connected")
})
.catch((err)=>{
    console.log(err)
})


app.use("/api",route)

app.listen(7000,()=>{
    console.log("connected")
})