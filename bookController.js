const bookModel = require("./bookModel")

const bookController={
    createBook:async(req,res)=>{
        try {
            const data=req.body
            const bookData=new bookModel(data)

            const result=await bookData.save()
            console.log(data)
            return res.status(200).json("book data created")
        } catch (error) {
            return res.status(500).json("internal server error")
            
        }
    },

    getBookData:async(req,res)=>{
        try {
            const bookData=await bookModel.find()
            if(!bookData){
                return res.json({message:"no data available"} )
            }
            return res.status(200).json(bookData)
        } catch (error) {
            return res.status(500).json("internal server error")

        }
    },
    deleteBook:async(req,res)=>{
        try {
            const id=req.params.id
            const result=await bookModel.findByIdAndDelete(id)
        if(!result){
            return res.json({message:"task not found"})
        }
        return res.status(200).json({message:"delete bookData success"})
        } catch (error) {
            return res.status(500).json("internal server error")

        }
    },
    updateBook:async(req,res)=>{
        try {
            const id=req.params.id
            const data=req.body
            const result=await bookModel.findByIdAndUpdate(id,{$set:data},{new:true})
        if(!result){
            return res.json({message:"task not found"})
        }
        return res.status(200).json({message:"update bookData success"})
        } catch (error) {
            return res.status(500).json("internal server error")

        }
    }

}
module.exports=bookController