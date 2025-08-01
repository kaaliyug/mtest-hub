import express from "express";
import Record from "../models/Record.js";

const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).send("Server is running");
})

router.get("/api", async (req, res) => {
    try{
        const data = await Record.find()
        res.status(200).json(data)
    } catch(error) {
        console.error("Error in fetching data from db", error);
        res.send(500).json({message: "Internal server error"});
    }
})

export default router;