import express from "express"

const app  = express();

app.use(express.json());
app.use(express.urlencoded({extended : true}))

app.get("/" , (req , res)=>{
    res.json({
        msg : "home"
    })
})

app.post("/ragister" , (req , res)=>{
    res.json({
        msg : "register Page",
        data : req.body
    })
})

app.get("/profile/:name" , (req , res)=>{
    // console.log(req.params);
    
    res.json({
        msg : "profile page",
        data : req.params
    })
})

app.listen(3000)