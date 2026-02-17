import { Elysia } from "elysia"
import { AuthService } from "./service"
import { AuthModel } from "./models"

export const app = new Elysia({prefix: "auth"})
    .post("/signup", async ({body})=>{
        const token = await AuthService.signup(body.email,body.password)
        return{
            token: token
        }
    },{
        body:AuthModel.signUpSchema,
        response: {
            200: AuthModel.signUpResponseSchema,
            400: AuthModel.signupFailedResponseSchema
        }
    })
    .post("/signin", async ({body})=>{
        const userId = await AuthService.signin(body.email,body.password)
        return{
            id: userId
        }
    },{
        body: AuthModel.signInSchema,
        response:{
            200: AuthModel.signInResponseSchema,
            400: AuthModel.signinFailedResponseSchema
        }
    })