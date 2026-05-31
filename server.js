import { WebSocketServer } from "ws";


// Create a WebSocket server on port 8080
const wss = new WebSocketServer({ port: 8080 });



//connection Event
wss.on('connection', (socket, request) => {
    const ip = request.socket.remoteAddress;
    console.log(`New client connected: ${ip}`);


    //message Event
    socket.on('message', (message) => {
        const messageStr = message.toString();
        console.log(`Received message from ${ip}: ${messageStr}`);

        // Broadcast the message to all connected clients
        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(`Message from ${ip}: ${messageStr}`);
            }
        });
    });

    //error Event
    socket.on('error', (error) => {
        console.error(`Error from ${ip}:`, error.message);
    });

    //close Event
    socket.on('close', () => {
        console.log(`Client disconnected: ${ip}`);
    });
});

console.log('WebSocket server is running on ws://localhost:8080');