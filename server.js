const express=require('express')
const app=express()
const mongoose=require('mongoose')
const user=require('./schema.js')
const dotenv=require('dotenv')

dotenv.config()


mongoose.connect(process.env.DB_STRING)
.then(()=>{
    console.log('DB connected successfully')
})

app.use(express.json())

app.get('/getuser',async(req,res)=>{
    try{
        const data=await user.find()
        res.status(200).json({message:'data fetched successfully',data})
    }catch(error){
        res.status(500).json({message:"internal server error"})
        
    }
})

app.post('/adduser',async(req,res)=>{
    try{
        const body=req.body
        const data=await user.create(body)
        res.status(200).json({message:'data created successfully',data})
    }catch(error){
        res.status(500).json({message:"internal server error"})
        
    }
})

app.put('/updateuser/:id',async(req,res)=>{
    try{
        const body=req.body
        const id=req.params.id
        const data=await user.findByIdAndUpdate(id,body)
        res.status(200).json({message:'data updated successfully',data})
    }catch(error){
        res.status(500).json({message:"internal server error"})
        
    }
})

app.delete('/deleteuser/:id',async(req,res)=>{
    try{
        const id=req.params.id
        const data=await user.findByIdAndDelete(id)
        res.status(200).json({message:'data deleted successfully',data})
    }catch(error){
        res.status(500).json({message:"internal server error"})
        
    }
})

app.listen(8090,()=>{
    console.log('server running')
})