import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import auth from "./middleware/auth.js";
import isAdmin from "./middleware/isAdmin.js";
import adminRoutes from "./routes/admin.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/protected", auth, (req, res) => {
  res.json({
    message: "You accessed protected route",
    user: req.user,
  });
});

app.get("/admin", auth, isAdmin, (req, res) => {
  res.send("Welcome Admin");
});

app.use("/auth", authRoutes);
app.use("/admin", auth, isAdmin, adminRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});