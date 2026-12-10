import express from "express"
import mongoose from "mongoose";
import env from "dotenv";
import Faculty from "./models/Faculty.js";
import dns from "node:dns";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import auth from "./middleware/auth.js";
import Attendance from "./models/Attendance.js";



const app = express();
env.config();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
dns.setServers(["8.8.8.8", "8.8.4.4"]);

mongoose.connect(process.env.MONGODB_URI).then(() => {
    console.log("DB connect");

}).catch((err) => {
    console.log("msg: ", err);

});

app.get("/", (req, res) => {
    res.send("Employee Attendance API Running");
});

app.post("/ragister", async (req, res) => {

    const faculties = await Faculty.findOne({ email: req.body.email });
    console.log(faculties);

    if (!faculties) {
        if (req.body.confirm == req.body.password) {
            const hashpassword = await bcrypt.hash(req.body.password, 10);
            const user = await Faculty.create({
                name: req.body.name,
                email: req.body.email,
                password: hashpassword,
                confirm: req.body.confirm

            });
            res.json({
                msg: "Faculty Register Successfully",
                data: user
            })
        } else {
            res.json({
                msg: "Worng Password"
            })
        }
    } else {
        res.json({
            msg: "Email Alrady Exit"
        })
    }
});

app.post("/login", async (req, res) => {
    const exitfaculties = await Faculty.findOne({ email: req.body.email });
    console.log(exitfaculties);

    if (exitfaculties) {
        const islogin = await bcrypt.compare(req.body.password, exitfaculties.password);
        if (islogin) {
            const token = jwt.sign(
                { email: exitfaculties.email },
                process.env.JWT_KEY,
                { expiresIn: "1h" }
            );

            res.json({
                msg: "Login Successfully",
                token: token
            });
        } else {
            res.json({
                msg: "Invaild Password"
            })
        }
    } else {
        res.json({
            msg: "Email Alrady not Exit"
        })
    }

})

app.get("/profile", auth, (req, res) => {
    res.json({
        msg: "Profile Access Successfully",
        user: req.user
    })
})




app.post("/attendance", auth, async (req, res) => {

    const faculty = await Faculty.findOne({
        email: req.user.email
    });

    if (faculty) {

        const attendance = await Attendance.create({
            faculty: faculty._id,
            date: new Date().setHours(0, 0, 0, 0),
            status: "Present"
        });

        res.json({
            msg: "Attendance Mark Successfully",
            data: attendance
        });

    } else {
        res.json({
            msg: "Faculty Not Found"
        });
    }

});




app.get("/attendance/today", auth, async (req, res) => {

    const faculty = await Faculty.findOne({
        email: req.user.email
    });

    if (faculty) {

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const attendance = await Attendance.find({
            faculty: faculty._id,
            date: today
        });

        res.json({
            msg: "Today Attendance Successfully",
            data: attendance
        });

    } else {
        res.json({
            msg: "Faculty Not Found"
        });
    }

});



app.listen(process.env.PORT, () => {
    console.log("Server Running");

})