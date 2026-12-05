import express from "express";
import mongoose from "mongoose";
import env from "dotenv";
import bcrypt from "bcryptjs"
import dns from "node:dns";
import { type } from "node:os";
import cors from "cors"

env.config();
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());
mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("DB connect");
    
}).catch((err)=>{
    console.log("msg: ",err);
    
});

// const adminSchema = mongoose.Schema({
//     username : {
//         required : true,
//         type : String,
//         unique : true
//     },
//     email : {
//         required : true,
//         type : String,
//     },
//     password : {
//         required : true,
//         type : String,
//         unique : true
//     }
// });

// =========================================================================================================

// categotySchama

const categotySchama = mongoose.Schema({
    categoryname : {
        required : true,
        type : String,
       unique : true
    },
    imgurl : {
        type : String,
        require : true
    },
    discription : {
        type : String,
        require : true
    }
});

const category = mongoose.model("category" , categotySchama);

app.get("/category", async (req, res) => {
    try {
        const data = await category.find();

        res.status(200).json({
            category: data
        });
    } catch (err) {
        console.log("CATEGORY ERROR:", err.message);

        res.status(500).json({
            msg: err.message
        });
    }
});





// =========================================================================================================

// const user = {
//     username : "shruti",
//     email : "shrutidhanani59@gmail.com",
//     password : "1234"
// }
// const admin = mongoose.model("admin" , adminSchema);

// app.get("/admin" , async(req , res)=>{
//     const hashpassword = await bcrypt.hash(user.password , 10);

//     await admin.create({
//         ...user,
//         password:hashpassword
//     });

//     console.log("connect");
    
// })


app.listen(process.env.PORT , ()=>{
    console.log("Server running");
    
});
