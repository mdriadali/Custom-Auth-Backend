import { Router } from "express";
import userRouter from "./user";
import validationRouter from "./validation";

const appRouter=Router()

///api/v1/auth/user/* => userRouter
///api/v1/auth/validate/* => validationRouter


appRouter.use("/user", userRouter) 
appRouter.use("/validate", validationRouter)


export default appRouter 