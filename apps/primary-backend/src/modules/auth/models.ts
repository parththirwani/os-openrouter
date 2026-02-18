import { t } from "elysia"

export namespace AuthModel{
    export const signUpSchema = t.Object({
        email: t.String(),
        password: t.String()
    })

    export const signUpResponseSchema= t.Object({
        id: t.String()
    })

    export const signInSchema = t.Object({
        email: t.String(),
        password: t.String()
    })

    export const signInResponseSchema= t.Object({
        message: t.Literal("Signed in successfully")
    })
    export const signupFailedResponseSchema = t.Object({
        message: t.Literal("Error while signing up")
    })

    export const signinFailedResponseSchema = t.Object({
        message: t.Literal("Incorrect credentials")
    })

     export const profileResponseSchema = t.Object({
        credits: t.Number()
    })

    export const profileResponseErrorSchema = t.Object({
        message: t.Literal("Error while fetching user details")
    })

    export type signUpSchema               = typeof signUpSchema.static
    export type signUpResponseSchema       = typeof signUpResponseSchema.static
    export type signInSchema               = typeof signInSchema.static
    export type signInResponseSchema       = typeof signInResponseSchema.static
    export type signupFailedResponseSchema = typeof signupFailedResponseSchema.static
    export type profileResponseSchema      = typeof profileResponseSchema.static
    export type profileResponseErrorSchema = typeof profileResponseErrorSchema.static
    export type signinFailedResponseSchema       = typeof signinFailedResponseSchema.static
}

