import { mvc } from "./models/connectionDB.js";
import express from "express"
import router from "./routes/useroutes.js";


const app = express();

app.use("/" , router);


app.listen(3000);