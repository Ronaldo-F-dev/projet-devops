require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { sequelize } = require("./db");
const tasksRouter = require("./routes/tasks");

const app = express();
app.use(cors());
app.use(express.json());
app.use(tasksRouter);

const PORT = process.env.PORT || 3005;

sequelize
  .sync()
  .then(() => {
    app.listen(PORT, "0.0.0.0", () =>
      console.log(`express-api running on port ${PORT}`)
    );
  })
  .catch((err) => {
    console.error("[FATAL] Impossible de se connecter à la base de données :", err.message);
    process.exit(1);
  });
