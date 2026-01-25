const http = require("http")

const server = http.createServer();

server.listen(3000,"127.0.0.1", () => {
    console.log("Server is listening on port 3000");
});

server.on("request", (req, res) => {
    res.end("Hello from the server");
});