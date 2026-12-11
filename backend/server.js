const cors = require("cors");
const express = require('express');
const authRoutes = require("./routes/auth");
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully!'))
    .catch((error) => console.log('MongoDB Error:', error));

app.get('/', (req, res) => {
    res.json({
        message: "Backend Connected Successfully!"
    });
});

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
