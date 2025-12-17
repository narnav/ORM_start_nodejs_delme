import { sequelize } from "./db.js";
import { User } from "./models/User.js";

const init_table = async () => {
    await sequelize.sync(); // auto creates tables
    console.log("Tables synced.");
};
