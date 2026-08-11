if(process.env.NODE_ENV != "production"){
    require('dotenv').config({path: require('path').resolve(__dirname, '../.env') });
}


const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const dburl = "REMOVED_SECRET";
const port=process.env.PORT || 8000;
const status =require("http-status");
const { Server }=require("socket.io");
const {createServer}=require("node:http");
const {connectToSocket} = require("./controllers/scoketManger")
const userRouter=require("./Routes/useroutes.js");//take to user route 
//socket.io server steup connect socket.io to app server
const app = express();
const server=createServer(app);
const io=connectToSocket(server);
const mongourl=process.env.dburl;

app.use(cors());
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({limit:"40kb",extended:true}));




async function main(){
    await mongoose.connect(mongourl);
}
main().then(() => {
    console.log('Connected to Database');
}).catch(err => {
    console.error('MongoDB connection error:', err);
});

//apis routes;
app.use("/user",userRouter);


server.listen(port,(req,res)=>{
    console.log("Port is listening");
});