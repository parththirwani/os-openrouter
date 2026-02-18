import { resolve } from "path";
import { config } from "dotenv";

config({ path: resolve(import.meta.dir, "../.env") });  

import { Elysia } from "elysia";
import { app as authApp } from "./modules/auth";
import { app as apiKeyApp } from "./modules/apiKeys";
import { app as modelsApp} from "./modules/models"
import { app as paymentsApp} from "./modules/payments"

const app = new Elysia()
.use(authApp)
.use(apiKeyApp)
.use(modelsApp)
.use(paymentsApp)
.listen(3000);