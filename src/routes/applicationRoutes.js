const {Router}=require('express');
const {addApplication,getApplications,getApplicationById,updateApplications,deleteApplications}=require("../controllers/applicationController");
const authMiddleware=require("../middleware/authMiddleware");


const appRouter=Router();


appRouter.post("/addapplication",authMiddleware,addApplication);
appRouter.get("/application",authMiddleware,getApplications);
appRouter.get("/applications/:id",authMiddleware,getApplicationById);

appRouter.put("/updateapplication/:id",authMiddleware,updateApplications);
appRouter.delete("/deleteapplication/:id",authMiddleware,deleteApplications)




module.exports=appRouter;