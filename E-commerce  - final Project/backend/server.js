import express from "express";
import mongoose from "mongoose";
import env from "dotenv";
import bcrypt from "bcryptjs"

env.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));

mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("DB connect");
    
}).catch((err)=>{
    console.log("DB ERROR", err.message);
    
});

const adminSchema = mongoose.Schema({
    username : {
        required : true,
        type : String,
        unique : true
    },
    email : {
        required : true,
        type : String,
    },
    password : {
        required : true,
        type : String,
        unique : true
    }
});

const user = {
    username : "shruti",
    email : "shrutidhanani59@gmail.com",
    password : "1234"
}
const admin = mongoose.model("admin" , adminSchema);

app.get("/admin" , async(req , res)=>{
    const hashpassword = await bcrypt.hash(user.password , 10);

    await admin.create({
        ...user,
        password:hashpassword
    });
    console.log("connect");
    
})


app.listen(process.env.PORT , ()=>{
    console.log("Server running");
    
});
