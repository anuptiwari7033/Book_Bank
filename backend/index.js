import express from "express";
import mongoose from "mongoose"
import dotenv from "dotenv";
import bookRoute from "./router/book.route.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const uri=process.env.MONGO_URI;
try{
 mongoose.connect(uri, {useNewUrlParser: true, useUnifiedTopology: true});
 console.log("Connected to MongoDB");
}
catch(error){
  console.log("Error in connecting to MongoDB", error);
}

app.use("/Book",bookRoute)
app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});

