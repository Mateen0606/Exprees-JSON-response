const express = require('express');
const app = express();

app.use(express.json());

// GET API
app.get('/', (req, res) => {
    res.send('Hello World');
});

// POST API
app.post('/data', (req, res) => {
    const userData = req.body;

    res.json({
        message: "Data received successfully",
        data: userData
    });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});