import express from "express"
import mongoose from "mongoose";
import env from "dotenv";
import Faculty from "./models/Faculty.js";


const app = express();
env.config();
app.use(express.json());
app.use(express.urlencoded({extended:true}));

mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("DB connect");
    
}).catch((err)=>{
    console.log("msg: ",err);
    
});

app.get("/", (req, res) => {
    res.send("Employee Attendance API Running");
});

app.post("/faculty", async (req, res) => {
    try {
        const faculties = await Faculty.create(req.body);

        res.json({
            msg: "Faculty Added Successfully",
            data: faculties
        });
    } catch (err) {
        res.status(500).json({
            msg: err.message
        });
    }
});


app.listen(process.env.PORT , ()=>{
    console.log("Server Running");
    
})