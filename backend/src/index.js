const express = require('express');
const cors = require('cors');
const connectToMongodb = require('./database/db');


const app = express();

require('dotenv').config();

app.use(express.json());

app.use(
    cors()
);

app.use('/api/auth', require("./routes/user-routes"));
app.use('/api/auth', require("./routes/food-routes"));
app.use('/api/auth', require("./routes/cart-routes"));
app.use('/api/auth', require("./routes/order-routes"));

const port = process.env.PORT || 5002;

app.listen(port, () => {
    console.log(`Server is running at  port no. - ${port}`);
    connectToMongodb();
})