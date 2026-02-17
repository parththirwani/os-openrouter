import { prisma } from "db"
export abstract class AuthService{
    static async signup (email : string , password: string): Promise<string> {
        const user = await prisma.user.create({
            data:{
                email,
                password
            }
        })
        return "123-token"
    }

    static async signin (email: string , password: string): Promise<string> {
        return "124"
    }
}