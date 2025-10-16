import mongoose from "mongoose"
const bookSchema=mongoose.Schema(
    {   id:Number,
        image:String,
        categery:String,
        price:Number,
        name:String,
         title:String,
       
    });
    const Book=mongoose.model("Book",bookSchema);
    export default Book;