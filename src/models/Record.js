import mongoose from "mongoose"

const newSchema = new mongoose.Schema({
    name : {type: "String", required: true},
    email : {type: "String", required: true},
    address : {type: "String", required: true},
    phone :{type: "String", required: true},
    company: {type: "String", required: true},
    website: {type: "String", required: true},
    imageUrl: { type: "String", required: true }
}, {timestamps: true});

const Record = mongoose.model("Record", newSchema);

export default Record;