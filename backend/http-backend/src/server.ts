import express from "express";

const app = express();

const PORT: number = 3000;

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "RealmSync HTTP Backend"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});