import { Router } from "express";
import * as usersHandler from "../handlers/user-handler";

const userRouter = Router()

///api/v1/auth/user/876456 => userRouter
userRouter.get("/:id", usersHandler.getUser)
userRouter.post("/signup", usersHandler.registerUser)
userRouter.post("/login", usersHandler.loginUser)

 
export default userRouter