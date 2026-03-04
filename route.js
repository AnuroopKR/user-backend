

const express=require("express")
const userController=require("./controller")
const bookController = require("./bookController")

const route=express()
route.get("/user",userController.getUsers)
route.post("/user",userController.createUser)

route.get("/book",bookController.getBookData)
route.post("/book",bookController.createBook)
route.delete("/book/:id",bookController.deleteBook)
route.put("/book/:id",bookController.updateBook)



module.exports=route