import "dotenv/config";
import app from "./app.js";
import { connectToDatabase } from "./config/db.js";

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

