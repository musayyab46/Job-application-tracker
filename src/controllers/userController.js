const {AddUserProfile}=require("../services/userService");
const {ValidateUser}=require("../services/userService");
const {getUser}=require("../services/userService");

const bcrypt=require('bcrypt');


const signup=async (req,res)=>{
    try{
        const data=req.body;
        
        if(!data.email || !data.password){
            res.status(400).json({
                message:"Email and password are required fields"
            })
        }
        const hashedpassword=await bcrypt.hash(data.password,10);
        data.password=hashedpassword;

        const result=await AddUserProfile(data);

        res.status(201).json({
            success:true,
            data:result
        })
    }
    catch(err){
        console.error(err);

        res.status(500).json({
            success:false,
            messsage:err.message
        })
    }

}
const login=async(req,res)=>{
    try{
        const data=req.body;
        
        if(!data.email || !data.password){
            res.status(400).json({
                message:"Email and password are required fields"
            })
            return;
        }

        const user=await ValidateUser(data.email);

        if(!user){
            res.status(404).json({
                message:"User is not registered"
            })
            return;
        }

        const isMatch=await bcrypt.compare(data.password,user.password);

        if(!isMatch){
            res.status(400).json({
                message:"Invalid credentials"
            })
            return;
        } 

        // add session data
        req.session.user={
            id:user.id,
            email:user.email
        }
        console.log("Before save:",req.session);
        req.session.save((err)=>{
            if(err){
                return res.status(500).json({
                    success:false,
                    message:err.message
                })
            }
        console.log("After save:", req.session);

            return res.status(200).json({
                success:true,
                message:"You are logged in successfully"
            })
        })

    }
    catch(err){
        console.error(err);
        res.json({
            success:false,
            message:err.message
        })
    }
}

const getProfile= async (req,res)=>{
    const userId=req.session.user?.id;
    try{
    const user=await getUser(userId);

    const name=user?.name;
    const email=user?.email;
      return res.status(200).json({
        name:name,
        email:email
      })

    }
    catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

const logout=async (req,res)=>{
    try {
        req.session.destroy((err)=>{
            if(err){
                return res.status(500).json({
                    success:false,
                    message:"Logout failed"
                });
            }
            res.clearCookie("connect.sid");

            return res.status(200).json({
                success:true,
                message:"Logged out successfully"
            });
        })
    }
    catch(err){

        return res.status(500).json({
            success:false,
            message:err.message
        })

    }
}

module.exports={
    signup,
    login,
    getProfile,
    logout
}
