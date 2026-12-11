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
   await category.create({
    categoryname : "Sport And Fitness",
    imgurl : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCS_Ob_pC8cC-Gt9LUEUaPRKp5wMbRlbMieV7TihDsmci_5LZUjVXZYsk&s=10",
    discription : "Sport And Fitness"
   });

   res.json({
    msg : "add data"
   })
});


app.get("/allcategory", async (req, res) => {
    try {
        const data = await category.find();

        console.log("CATEGORY DATA:", data);

        res.status(200).json({
            category: data
        });

    } catch (error) {
        console.log("ALL CATEGORY ERROR:", error);

        res.status(500).json({
            msg: error.message
        });
    }
});
// ========================================================================================================

const productSchama = mongoose.Schema({
    productName :{
         type : String,
        require : true
    },
    stock :{
         type : Number,
        require : true
    },
    price :{
         type : Number,
        require : true
    },
    imgurl :{
         type : String,
        require : true
    },
    category :{
         type : mongoose.Schema.Types.ObjectId,
        ref : "category"
    }
}, {timestamp : true})

const product = mongoose.model("product" , productSchama);



app.post("/addproduct", async (req, res) => {
 
    const data = req.body;

    // console.log("PRODUCT DATA:", data);

    const productdata = await product.create(data);

    res.status(201).json({
      msg: "Product Added Successfully",
      product: productdata,
    });

  } 
  
);

app.get("/getproduct" , async(req , res)=>{
    const getproduct = await product.find().populate("category");

    res.json({
        msg : "Get Product",
        getproduct : getproduct
    })
});


// =========================================================================================================
const catalogSchama = mongoose.Schema({
    productName: {
        type: String,
        required: true
    },
    stock: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    imgurl: {
        type: String,
        required: true
    }
}, { timestamps: true });

const Catalog = mongoose.model("catalog", catalogSchama);


// Server માંથી Direct Data Insert
app.get("/insertcatalog", async (req, res) => {
    try {
        const data = await Catalog.create({
           productName: "Portable Bluetooth Speaker",
        stock: 14,
        price: 2299,
        imgurl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
        });

        res.json({
            msg: "Data Insert Successfully",
            data: data
        });
    } catch (error) {
        res.status(500).json({
            msg: "Data Insert Failed",
            error: error.message
        });
    }
});
// GET All Catalog Data
app.get("/addcatalog", async (req, res) => {
    try {
        const data = await Catalog.find();

        res.json({
            msg: "Catalog Data Successfully",
            data: data
        });
    } catch (error) {
        res.status(500).json({
            msg: "Data Fetch Failed",
            error: error.message
        });
    }
});


// =========================================================================================================


const saleSchama = mongoose.Schema({
    productName: {
        type: String,
        required: true
    },
    stock: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    imgurl: {
        type: String,
        required: true
    }
}, { timestamps: true });

const Sale = mongoose.model("sale", saleSchama);


// INSERT SALE DATA
app.get("/insertsale", async (req, res) => {
    try {
        const data = await Sale.create({
               productName: "Modern Table Lamp",
        stock: 25,
        price: 1199,
        imgurl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
        });

        res.json({
            msg: "Sale Data Insert Successfully",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            msg: "Sale Data Insert Failed",
            error: error.message
        });
    }
});


// GET ALL SALE DATA
app.get("/addsale", async (req, res) => {
    try {
        const data = await Sale.find();

        res.json({
            msg: "Sale Data Successfully",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            msg: "Sale Data Fetch Failed",
            error: error.message
        });
    }
});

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
