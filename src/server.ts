import express from "express";
import userRouters from "./modules/v1/onboarding/route/user.route.js";

const app = express();

app.use(express.json());
app.use("/api/v1/users", userRouters);

export default app;