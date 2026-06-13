import { configDotenv } from "dotenv";
import express, { Request, Response } from "express";

configDotenv();

const app = express();

app.get("/", (req: Request, res: Response) => {
    res.json({
        name: "ngroder",
        version: "1.0.0",
        status: "running"
    });
});

const port: number = Number(process.env.PORT) || 8080;

const server = app.listen(port, () => {
    console.info(`Server is running on http://localhost:${port}`);
});

server.on("error", (err) => {
    console.error(`Failed to start server: ${err.message}`);
});