const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const logger = require("./middleware/logger");

const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());
app.use(logger);

connectDB();

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});