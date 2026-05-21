const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://lofain:Aysha123*@ac-t4s6bl4-shard-00-00.wynyouu.mongodb.net:27017,ac-t4s6bl4-shard-00-01.wynyouu.mongodb.net:27017,ac-t4s6bl4-shard-00-02.wynyouu.mongodb.net:27017/?ssl=true&replicaSet=atlas-319218-shard-0&authSource=admin&appName=Cluster0", { family: 4 });
        console.log("DB connected");
    } catch (err) {
        console.log("DB error:", err);
    }
};

module.exports = connectDB;