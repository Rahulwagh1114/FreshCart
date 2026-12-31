import mongoose,{Schema,Document} from "mongoose";

interface IProduct extends Document{
    name:string;
    description:string,
    discountBadge?:number;
    image:string;
    ratingCount?:number;
    rating:number;
    newPrice:number;
    oldPrice:number;
}
const productSchema=new Schema<IProduct>({
name:{
    type:String,
    required:true,
},
description:{
    type:String
},
discountBadge:{
    type:Number,
},
image:{
    type:String,
    required:true
},
ratingCount:{
    type:Number,
},
rating:{
    type:Number,
    required:true,
},
newPrice:{
    type:Number,
    required:true
},
oldPrice:{
    type:Number,
    required:true
},
},{timestamps:true}
);

const Products=mongoose.model<IProduct>("Products",productSchema);
export default Products;