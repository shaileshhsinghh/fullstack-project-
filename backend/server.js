const express = require('express');
const errorhandler = require('./middlewares/errorMiddleware');
require('dotenv').config();
const dbConnect = require('./model/userModel');
const routes = require('./routes/userRoute');
const notfound = require('./middlewares/notfound');

const app = express();
dbConnect();

app.use(express.json());
app.use('/',routes);

app.use('/',notfound);


app.use(errorhandler);

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on PORT ${process.env.PORT}`);
});