import dotenv from "dotenv";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI environment variable");
  process.exit(1);
}

connectDatabase(MONGODB_URI).then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 CUTZ backend listening on http://localhost:${PORT}`);
  });
});
