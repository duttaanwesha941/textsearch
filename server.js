import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import searchRoutes from "./routes/searchroutes.js";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// MONGODB CONNECTION
mongoose.connect("mongodb+srv://duttaanwesha941_db_user:Project123@cluster0.aiyya4j.mongodb.net/textsearchdb?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));

// MIDDLEWARE
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// SET EJS VIEW ENGINE
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ROUTES
app.use("/search", searchRoutes);

// HOME PAGE
app.get("/", (req, res) => {
  res.render("index");
});

// START SERVER
app.listen(4000, () => {
  console.log("✅ Server running at http://localhost:4000");
});
