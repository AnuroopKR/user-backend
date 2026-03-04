const mongoose=require("mongoose")

const bookSchema=new mongoose.Schema({
   name:String,
    auther:String,
    publisher:String,
    joner:String,
    publishDate:String

},{
    timestamps:true
})


module.exports=mongoose.model("book",bookSchema)