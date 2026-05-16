import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import productRoute from "./routes/productRoutes.js";

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(helmet());

app.use("/api/products", productRoute);

export default app;
