import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectToDatabase } from "./config/db.js";

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5000;

connectToDatabase(process.env.MONGODB_URI)
  .then(() => {
    app.listen(port, () => {
      console.log(`Bug Autopsy Journal API listening on port ${port}.`);
    });
  })
  .catch((error) => {
    console.error(`Database connection failed: ${error.message}`);
    process.exitCode = 1;
  });

