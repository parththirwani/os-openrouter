import { Elysia } from "elysia";
import { app as authApp} from "./modules/auth"

const app = new Elysia().use(authApp).listen(3000);

