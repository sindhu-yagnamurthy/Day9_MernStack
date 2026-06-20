require("dotenv").config();

const app = require('./src/app');
const { connectToDB } = require('./src/config/db');

const startServer = async () => {
    try {
        await connectToDB();

        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        });

    } catch (error) {
        console.error('Failed to start server:', error);
    }
};

startServer();