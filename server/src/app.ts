import "dotenv/config";
import express from "express";
import cors from "cors";
import { env_var } from "./config/dotenv.config.ts";
import { AuthMiddleware } from "./middleware/authentication.middleware.ts";
import { checkDatabaseConnection } from "./config/database.config.ts";
import AuthRouter from './auth/authentication.route.ts'

const app = express();
app.use(cors());
app.use(express.json())

async function startServer() {
  const isConnected = await checkDatabaseConnection();

  if (!isConnected) {
    console.log("server startup aborted");
    process.exit(1);
  }

  app.use("/api/auth", AuthRouter);

  app.get("/", AuthMiddleware, (req, res) => {
    res.json({ message: "Server is running very fast" });
  });

  app.listen(env_var.PORT, () => {
    console.log("Your server is running on port", env_var.PORT);
  });
}

startServer();
