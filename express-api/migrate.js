require("dotenv").config();
const { sequelize } = require("./src/db");

sequelize
  .sync({ force: false })
  .then(() => {
    console.log("Migration Express terminée — tables créées.");
    process.exit(0);
  })
  .catch((err) => {
    console.error("[FATAL] Échec de la migration :", err.message);
    process.exit(1);
  });
