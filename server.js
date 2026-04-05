require('dotenv').config();
const express=require('express');
const cors=require('cors');
const session=require('express-session');
const pgSession=require('connect-pg-simple')(session);
const prisma=require('./src/config/prisma');

const applicationRoutes=require('./src/routes/applicationRoutes')
const userRoutes=require('./src/routes/userRoutes')

const app=express();
app.use(express.json());
app.use(cors());

app.use(session({
    store:new pgSession({
        conString:process.env.DATABASE_URL,
        createTableIfMissing:true
    }),
    secret:process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized:false,

    cookie:{
        httpOnly: true,
        secure:false,
        maxAge: 1000*60*60*24,
    },
})
);

app.use("/api/apply",applicationRoutes);

app.use("/api/user",userRoutes);


app.get("/",function (req,res){
    res.json({
        "message":"Welcome to backend"
    }
    )
})


async function startServer() {
    try {
        await prisma.$connect(); 

        console.log("✅ Database connected successfully");

        app.listen(process.env.PORT, () => {
            console.log(`🚀 Server is running on port ${process.env.PORT}`);
        });

    } catch (err) {
        console.error("❌ Failed to connect DB:", err);
    }
}

startServer();
