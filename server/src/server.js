import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";

const PORT = process.env.PORT || 5000;

async function startServer() {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in environment configuration.");
  }

  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`PrepPilot API server running on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start PrepPilot API server:", error.message);
  process.exit(1);
});
