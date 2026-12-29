import express from "express";
import cors from "cors";
import menuRoutes from "./routes/menuRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();

app.use(cors({
  origin: [
    "https://crave-cart-liart.vercel.app",
    "http://localhost:5173",
    /\.vercel\.app$/  // Allows all your Vercel preview deployment URLs
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true
}));

app.use(express.json());

app.get("/", (req, res) => res.send("CraveCart API is running 🍔"));
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server." });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`CraveCart API running at http://localhost:${PORT}`));
