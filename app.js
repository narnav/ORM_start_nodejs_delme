import promptSync from "prompt-sync";
import { connectDB } from "./db.js";
import { User } from "./models/User.js";

const prompt = promptSync();

export const Selctions = Object.freeze({
    ADD: 1,
    DISPLAY: 2,
    EXIT: 3,
});

export const menu = () => {
    console.log("\nWelcome to my app...");
    console.log("1 - ADD");
    console.log("2 - DISPLAY");
    console.log("3 - EXIT");
    return Number(prompt("your selection? "));
};

const add_new_contact = async () => {
    await User.create({
        name: prompt("your name? "),
        email: prompt("your email? "),
    });
    console.log("User added successfully.");
};

const get_all_users = async () => {
    const users = await User.findAll();
    console.table(users.map(u => u.toJSON()));
};

const close_db = async () => {
    await sequelize.close();
};

const main = async () => {
    await connectDB();
    await User.sync();

    while (true) {
        const user_selection = menu();

        if (user_selection === Selctions.EXIT) {
            console.log("Goodbye!");
            process.exit(0);
        }

        if (user_selection === Selctions.ADD) {
            await add_new_contact();
        }

        if (user_selection === Selctions.DISPLAY) {
            await get_all_users();
        }
    }
};

main();
