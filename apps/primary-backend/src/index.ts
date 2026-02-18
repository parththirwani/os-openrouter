import { resolve } from "path";
import { config } from "dotenv";

config({ path: resolve(import.meta.dir, "../.env") });  

import { Elysia } from "elysia";
import { app as authApp } from "./modules/auth";
import { app as apiKeyApp } from "./modules/apiKeys";

const app = new Elysia().use(authApp).use(apiKeyApp).listen(3000);