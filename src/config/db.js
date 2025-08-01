import mongoose from "mongoose";
import Record from "../models/Record.js";
import { users_profile } from "../../data.js";

export const connect = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)   
        await seedProdfile()
        console.log("DB connected");
    } catch (error) {        
        console.error("Error connecting to DB:", error);
        process.exit(1);
    }
}

async function seedProdfile() {
    const Users = await Record.countDocuments();
    if(Users > 0) {
        console.log("Users seed is already done");
        return;
    }

    for (const user of users_profile) {
        user.imageUrl = `/users/${user.imageUrl}`;
        await Record.create(user);
    }
    console.log("Users seed done");
}