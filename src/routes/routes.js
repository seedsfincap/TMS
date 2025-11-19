




let express = require('express');
let app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const { apiLimiter } = require('../utils/apiLimitations');
const { requestLogger } = require('../utils/loggerMiddleware');
const { errorHandler } = require('../utils/errorHandler');
app.use(apiLimiter);
app.use(requestLogger)


require('dotenv').config();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));


const { SERVER_BASE_PATH } = require('../../config/ENV_CONFIG');


app.use(`${SERVER_BASE_PATH}/task`, require('./Task/TaskRoutes'));
app.use(`${SERVER_BASE_PATH}/team`, require('./User/UserRoutes'));

app.use(errorHandler);
module.exports = app;




