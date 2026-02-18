import { Cookie, Elysia } from "elysia"
import { AuthService } from "./service"
import { AuthModel } from "./models"
import jwt from "@elysiajs/jwt"

export const app = new Elysia({ prefix: "auth" }, ).use(
        jwt({
            name: 'jwt',
            secret: process.env.JWT_SECRET!
        })
    )
    .post("/signup", async ({ body, status }) => {
        try {
            const id = await AuthService.signup(body.email, body.password)
            return {
                id: id
            }
        }catch(e){
            console.log(e)
            return status (400,{
                message: "Error while signing up"
            })
        }
    }, {
        body: AuthModel.signUpSchema,
        response: {
            200: AuthModel.signUpResponseSchema,
            400: AuthModel.signupFailedResponseSchema
        }
    })
    .post("/signin", async ({ jwt, body, status, cookie: { auth } }) => {
        const { correctCredentials, userId } = await AuthService.signin(body.email, body.password)
        if (correctCredentials && userId) {
            const token = await jwt.sign({ userId })
            if (!auth) {
                auth = new Cookie("auth", {});
            }

            auth.set({
                value: token,
                httpOnly: true,
                maxAge: 7 * 86400,
            })

            return {
                message: "Signed in successfully"
            }
        } else {
            return status(403, {
                message: "Incorrect credentials"
            })
        }
    }, {
        body: AuthModel.signInSchema,
        response: {
            200: AuthModel.signInResponseSchema,
            403: AuthModel.signinFailedResponseSchema
        }
    })
    .resolve(async ({ cookie: { auth }, status, jwt}) => {
        if (!auth) {
            return status(401)
        }

        const decoded = await jwt.verify(auth.value as string);

        if (!decoded || !decoded.userId) {
            return status(401)
        }

        return {
            userId: decoded.userId as string
        }
    })