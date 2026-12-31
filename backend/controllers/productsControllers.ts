import { Request,Response } from "express";
import Products from "../models/productsModel";

       
//Create products//

export const createProduct=async(req:Request,res:Response):Promise<void>=>{
 try{
   const {name,description,discountBadge,image,ratingCount,rating,newPrice,oldPrice}=req.body;
    
   if(!name || !image || !newPrice|| !oldPrice){
    res.status(401).json({error:"Fill required feilds"})
      return;
   }

   const product=new Products({
    name,
    description,
    discountBadge,
    image,
    ratingCount,
    rating,
    newPrice,
    oldPrice
   })
   await product.save();

   res.status(200).json({error:"Product created succesfully"})

 }catch(error){
    console.log(error);
    res.status(500).json({error:"Internal server error"});
 }
}

//Get all products//

export const getProducts= async(req:Request,res:Response):Promise<void>=>{
    try{
       const allProducts=await Products.find();
       if(!allProducts||allProducts.length===0){
        res.status(404).json({error:"Data Is not found"})
        return;
       }

      res.status(200).json({success:true,allProducts});

    }catch(error){
        console.log(error);
         res.status(500).json({
            error: "Internal Server Error"
        });
    }
}


//Get single Products//

export const getSingleProduct=async(req:Request,res:Response):Promise<void> =>{
try{
 const {id}=req.params;
 const oneProduct=await Products.findById(id);
 if(!oneProduct){
    res.status(404).json({error:"Product is not found"})
    return;
 }

 res.status(200).json({success:true,oneProduct})
}catch(error){
 res.status(500).json({error:"Internal server error"})
}
};


//Update products //

export const updatProduct=async(req:Request,res:Response)=>{
    try{
      const {id}=req.params;
      const product=await Products.findById(id);
      if(!product){
        res.status(404).json({error:"Product is not found"})
        return;
      }

       const {discountBadge,description,ratingCount,rating,oldPrice,newPrice}=req.body;
       product.discountBadge=discountBadge;
       product.description=description;
       product.ratingCount=ratingCount;
       product.rating=rating;
       product.oldPrice=oldPrice;
       product.newPrice=newPrice;

        await product.save();

       res.status(200).json({message:"Product updated successfully",product})

    }catch(error){
        console.log(error)
        res.status(500).json({error:"Internal server error"})
    }
}

//Delete product //

export const deleteProduct=async(req:Request,res:Response)=>{
    try{
      const{id}=req.params;
      const product=await Products.findByIdAndDelete(id);
      if(!product){
        res.status(404).json({error:"Product is not found"})
        return;
      }
      res.status(200).json({message:"Product deleted successfully"})
    }catch(error){
        console.log(error);
        res.status(500).json({error:"Internal server error"});
    }
}
