const express = require('express');
const errorhandler = require('./middlewares/errorMiddleware');
require('dotenv').config();
const dbConnect = require('./model/DbConnect');
const cors = require('cors');
const routes = require('./routes/userRoute');
const notfound = require('./middlewares/notfound');

const app = express();
dbConnect();
app.use(cors());

app.use(express.json());
app.use('/api',routes);

app.use('/',notfound);


app.use(errorhandler);

app.listen(process.env.PORT);