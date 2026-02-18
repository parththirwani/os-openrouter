import { prisma } from "db"

export abstract class AuthService {

    static async signup(email: string, password: string): Promise<string> {
        try {
            const hashedPassword = await Bun.password.hash(password)

            const user = await prisma.user.create({
                data: {
                    email,
                    password: hashedPassword
                }
            })

            return user.id
        } catch (error) {
            if (
                typeof error === "object" &&
                error !== null &&
                "code" in error &&
                error.code === "P2002"
            ) {
                throw new Error("Email already registered")
            }

            throw new Error("Signup failed")
        }
    }

    static async signin(email: string, password: string): Promise<{correctCredentials: boolean, userId?: string}> {
        try {
            const user = await prisma.user.findUnique({
                where: { email }
            })

            if (!user) {
                return {correctCredentials: false}
            }

            const matched = await Bun.password.verify(password, user.password)

            if (!matched) {
                return {correctCredentials: false}
            }

            return {correctCredentials: true, userId: user.id}
        } catch (error) {
            if (error instanceof Error) {
                throw error
            }

            throw new Error("Signin failed")
        }
    }
}