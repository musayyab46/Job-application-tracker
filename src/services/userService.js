const prisma=require('../config/prisma');


const AddUserProfile=async (data)=>{

    return await prisma.user.create({
        data:{
            name:data.name,
            email:data.email,
            password:data.password
        }
    })
}

const ValidateUser=async (email)=>{
    return await prisma.user.findUnique({
        where:{
            email:email
        }
    })
}
const getUser=async(userId)=>{
    return await prisma.user.findUnique({
        where:{
            id:userId
        }
    })
}
module.exports={AddUserProfile,ValidateUser,getUser}