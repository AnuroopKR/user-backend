const userDb=require ("./userModel")
const bcrypt=require("bcrypt")

const userController={
    createUser:async(req,res)=>{
        try {
            const{name,email,password}=req.body

            const hashedPassword=await bcrypt.hash(password,10)

            const user =new userDb({
                name,
                email,
                password:hashedPassword
            })
            await user.save()
            return res.status(200).json("success")
        } catch (error) {
            return res.status(500).json("Internal server error")
        }
    },
    getUsers:async(req,res)=>{
        try {
            const users =await userDb.find()
            if(!users){
                return res.json("users not found")
            }
            return res.status(200).json(users)
        } catch (error) {
            return res.status(500).json("internal server error")
        }
    }
}

module.exports=userController