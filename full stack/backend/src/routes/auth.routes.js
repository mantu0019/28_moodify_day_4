const express = require("express");
const authRouter =express.Router();
const userController  = require("../controller/user.controller")
const identifyUser = require("../middleware/user.middleware") 
       



authRouter.post("/register",userController.registerController)
authRouter.post("/login",userController.loginController)
authRouter.get("/get-me",identifyUser,userController.getMeController)
authRouter.get("/logout",identifyUser,userController.logoutController)








module.exports = authRouter
