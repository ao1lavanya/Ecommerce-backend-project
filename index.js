const express = require("express");
const { PrismaClient} = require("@prisma/client");
const app = express();
const prisma = new PrismaClient();
app.use(express.json())
// Testing API
app.get("/",(req,res)=>{
    res.send("API is working")
})

// API-> /products using get method
app.get("/products",async(req,res)=>{
   try{
     // 1.data from frontend

    // 2. db logic
    const products = await prisma.Products.findMany({
        include:{review:true}
    })

    // 3. data to frontend
    res.status(200).json({message:"All products fetched" ,products:products})
   }catch(err){
    res.status(500).json({message:"internal server errror"})
   }
})

// api -> /products/:product_id using get method

app.get("/products/:product_id",async(req,res)=>{
    try{
        // 1. data from frontend
        const data = req.params
        // 2.db logic
        const productid = await prisma.Products.findUnique({
            where:{product_id: data.product_id},
            include:{review:true}
        })

        // 3. data to frontend
        res.status(200).json({message:"products fetched", data:productid})
    }catch(err){
        res.status(500).json({message:"internal server error"})
    }
})



app.listen(3000);