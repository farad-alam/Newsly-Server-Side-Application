const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require("dotenv");
const userRouter = require('./app/controler/user.controler');
const publisherRouter = require('./app/controler/publisher.controller');
const articleRouter = require('./app/controler/article.controler');
dotenv.config()


const app = express();
const PORT = process.env.PORT
const MONGO_URI = process.env.MONGO_URI 

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/users/", userRouter)
app.use("/api/publishers", publisherRouter);
app.use("/api/articles", articleRouter);

// Basic route
app.get('/', (req, res) => {
    res.send('NewsPaper Server is running');
});

// MongoDB connection
mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('MongoDB connected');
    // Start server after DB connection
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((err) => {
    console.error('MongoDB connection error:', err);
});