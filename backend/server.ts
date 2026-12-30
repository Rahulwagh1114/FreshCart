import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import express from "express";
import mongoose from "mongoose";
import "dotenv/config";
import cors, {CorsOptions} from "cors";
const app=express();

const port=Number(process.env.PORT)||8080;

const allowedOrigins:string[] = [
  "http://localhost:5173",
  "https://freshCart-murex.vercel.app",
];

    const corsOptions:CorsOptions={
        origin:(origin,callback)=>{
            if(!origin||allowedOrigins.includes(origin)){
                return callback(null,true);
            }
            return callback(new Error("Not allowed by cors"))
        },
        credentials:true,
    }
    

async function mongoDb(){
    try{
       await mongoose.connect(process.env.MONGO_URL as string,{ serverSelectionTimeoutMS: 30000 });
       console.log("Connected to database");
    }catch(error){
        console.log(error);
    }
}
await mongoDb();


app.listen(port,()=>{
    console.log("port is listing");
})