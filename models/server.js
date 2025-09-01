
// Servidor de Express
const express  = require('express');
const http     = require('http');
const socketio = require('socket.io');
const path     = require('path');

const Sockets  = require('./sockets');

class Server {

    constructor(){

        this.app = express();
        this.port= process.env.PORT || '8080';

        // Crear el servidor HTTP (SOCKET)
        this.server = http.createServer(this.app);

        //configuracion de sockets
        this.io = socketio(this.server,{/* configuraciones latencia, timeout etc... */});
    }

    middlewares(){
        this.app.use(express.static(path.resolve(__dirname,'../public')));
    }

    configureSockets(){
        this.sockets = new Sockets(this.io);
        //this.sockets.socketsEvents();
    }

    // Metodo para inicializar la aplicacion
    execute(){
        // Inicializar Middlewares
        this.middlewares();

        // Inicializar Sockets
        this.configureSockets();
        
        this.server.listen(this.port, () => {
            console.log('Servidor corriendo en http://localhost:',this.port);
        });
    }

}

module.exports = Server;