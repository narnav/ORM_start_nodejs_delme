import { Sequelize } from "sequelize";

export const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: "database.db",
    logging: false, // disable SQL logs
});

export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("Connected to SQLite database.");
    } catch (error) {
        console.error("DB Connection Error:", error);
    }
};
