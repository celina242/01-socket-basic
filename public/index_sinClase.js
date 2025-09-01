// Servidor de Express
const express = require('express');
const app = express();

// Servidor de Sockets
const server = require('http').createServer(app);

// Configuracion del socket server
const io = require('socket.io')(server);

// Desplegar el directorio publico
app.use(express.static(__dirname+'/public'));

// Conexion : Aqui podremos reaccionar cuando un cliente se conecta.
//socket ---> cliente
io.on('connection', (socket) => { 
    console.log(socket.id);

   /* socket.emit('message', {
        msj : 'Bienvenido al server',
        date : new Date(),
    });*/

    socket.on('mensaje-cliente', (data) => {
        //console.log(data);
        io.emit('mensaje-server', {
            msj: data.text,
            date: new Date(),
        });
    });


 });


server.listen(8080,()=>{
    console.log('Servidor escuchando en http://localhost:8080');
});