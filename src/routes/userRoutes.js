const {Router}=require('express');
const {signup,login,getProfile,logout}=require('../controllers/userController');
const authMiddleware=require("../middleware/authMiddleware");


const userRouter=Router();

userRouter.post("/signup",signup);

userRouter.post("/login",login);

userRouter.get("/profile",authMiddleware,getProfile);

userRouter.post("/logout",authMiddleware,logout)


module.exports=userRouter;