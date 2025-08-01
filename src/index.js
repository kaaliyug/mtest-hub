import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import router from "./routes/app.route.js";
import { connect } from "./config/db.js";



dotenv.config();
const app =  express();
const PORT = process.env.PORT || 3000;

// middlewares
// app.use(cors({
//     origin: "http://localhost:5173",
//   })
// );
app.use(cors());
app.use(express.json());


app.use("/api", router)
// app.get("/", (req, res) => {
//     res.send("server running on")
// })

connect().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
});