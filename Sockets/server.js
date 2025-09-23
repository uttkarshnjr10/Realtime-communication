const http = require("http");
const express = require("express");
const path = require("path");
const { Server } = require("socket.io");


const app = express();
const server = http.createServer(app);
const io = new Server(server);


io.on("connection", (socket) => {
    console.log("A user connected:", socket.id); 

    // listen for messages from clients
    socket.on("userMessage", (message) => {
    
      //  io.emit("message", message); 
      socket.broadcast.emit("message", message);

        /*
        io.emit → everyone
        socket.emit → sender only
        socket.broadcast.emit → everyone except sender
        */
    });


    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});


app.use(express.static(path.join(__dirname, "public")));


app.get("/", (req, res) => {
    return res.sendFile(path.join(__dirname, "public", "index.html"));
});

server.listen(8000, () => {
    console.log("Server is running on port 8000");
});
