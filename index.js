const Server = require('./models/server');
require('dotenv').config();
const socketioServer = new Server();

socketioServer.execute();