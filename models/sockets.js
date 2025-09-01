

class Sockets{

    constructor(io){

        this.io = io;
        this.socketsEvents()

    }

    socketsEvents(){
        //on connection;  
        this.io.on('connection',(socket)=>{
            //Escuchar evento : mensaje-server
            socket.on('mensaje-cliente', (data) => {
                console.log(data);
                this.io.emit('mensaje-server', {
                    msj: data.text,
                    date: new Date(),
                });
            });
        })  
    }
}

module.exports = Sockets;
