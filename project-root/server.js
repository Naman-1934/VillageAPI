import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import searchRoutes from "./src/routes/search.routes.js";
import { errorHandler } from "./src/middlewares/error.middleware.js";
import locationRoutes from "./src/routes/location.routes.js";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/v1", searchRoutes);


app.get("/", (req, res) => {
  res.send("API Running...");
});


app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

app.use("/api/v1", locationRoutes);