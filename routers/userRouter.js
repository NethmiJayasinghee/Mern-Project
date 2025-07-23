import express from "express"
import user from "../models/user.js"

const userRouter= express.Router()

userRouter.post("/",createUser)

export default userRouter;