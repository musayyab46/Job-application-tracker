const {createApplication,getApplication,getApplicationID,updateApplication,deleteApplication}=require("../services/applicationService")

const addApplication=async (req,res)=>{
    try{
        const data=req.body;

        data.userId=req.session.user?.id;

        const result=await createApplication(data);
        res.status(201).json({
            success:true,
            data:result
        });
    }
    catch(err){
        console.error(err);
        res.status(500).json({
            success:false,
            error:err.message

        })
    }
}

const getApplications=async (req,res)=>{
    try{
        const userId=req.session.user?.id;

        const result=await getApplication(userId);

        if(result.length==0){
            return res.status(200).json({
                success:true,
                message:"You have no applications",
                result:[]
            })
        }

        return res.status(200).json({
            success:true,
            result:result
        })

    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

const getApplicationById=async (req,res)=>{
    try{

    const appId=parseInt(req.params.id);

    //req.params will return an object not actual id
    const result=await getApplicationID(appId);


    if(!result){
        return res.status(404).json({
            success:true,
            message:"No APPLICATION EXIST"
        })
    }

    return res.status(200).json({
        success:true,
        result:result
    })

    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:err.message
        })
    }

}

const updateApplications=async (req,res)=>{
    try{
        const appId=parseInt(req.params.id);

        if(isNaN(appId)){
            return res.status(400).json({
                success:false,
                message:"Invalid application ID"
            })
        }
        const updateData=req.body;

        const result=await updateApplication(appId,updateData);

        return res.status(200).json({
            success:true,
            message:"Data successfullly updated",
            result:result
        })

    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:err.message
        })
    }
}
const deleteApplications=async (req,res)=>{
    try{
        const appId=parseInt(req.params.id);

        if(isNaN(appId)){
            return res.status(400).json({
                success:false,
                message:"Invalid application ID"
            })
        }
        const result=await deleteApplication(appId);

        return res.status(200).json({
            success:true,
            message:"Data successfullly deleted",
            result:result
        })

    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

module.exports={addApplication,getApplications,getApplicationById,updateApplications,deleteApplications};