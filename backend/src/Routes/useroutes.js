const {Router}= require("express");
const user = require("../controllers/user_controllers.js");
const router=Router();

router
.post("/register",user.register)
.post("/login",user.Login)

module.exports=router;