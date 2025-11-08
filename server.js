import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import app from "./src/app.js";

// ⚙️ Load biến môi trường
dotenv.config();

// 🧠 Kết nối MongoDB
connectDB();

// 🚀 Chạy server
const PORT = process.env.PORT || 1234;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
