const authMiddleware=(req,res,next)=>{
    try{
        if(!req.session || !req.session.user){
            return res.status(401).json({
                success:false,
                message:"Unauthorized -Please login first"
            });
        }
        console.log("SESSION IN MIDDLEWARE:", req.session);
        next();
    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:"Server error in auth middleware"
        })
    }
}

module.exports=authMiddleware;