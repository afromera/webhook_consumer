require('dotenv').config();
const express = require('express');

const app = express();

app.use(express.json());

app.use('/', (req, res, next) => {
    console.log(req.originalUrl)
    console.log(req.body)
    res.send('Hello World!');
})

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});