import { resolve } from "path";
import { config } from "dotenv";

config({ path: resolve(import.meta.dir, "../.env") });  

import { Elysia } from "elysia";
import { app as authApp } from "./modules/auth";

const app = new Elysia().use(authApp).listen(3000);