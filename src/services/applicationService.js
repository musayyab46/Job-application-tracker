const prisma=require('../config/prisma');

const createApplication=async (data)=>{
    return await prisma.application.create({
        data:{
            company:data.company,
            role:data.role,
            status:data.status || 'APPLIED',
            userId:data.userId,
            jobLink:data.jobLink
        }
    });
}
const getApplication=async (userId)=>{
    return await prisma.application.findMany({
        where:{
            userId:userId
        }
    })
}

const getApplicationID=async (appId)=>{
    return await prisma.application.findUnique({
        where:{
            id:appId
        }
    })
}

const updateApplication=async (appId,data)=>{
    return await prisma.application.update({
        where:{
            id:appId
        },
        data:data
    })
}
const deleteApplication=async (appId)=>{
    return await prisma.application.delete({
        where:{
            id:appId
        }
    })
}
module.exports={createApplication,getApplication,getApplicationID,updateApplication,deleteApplication};