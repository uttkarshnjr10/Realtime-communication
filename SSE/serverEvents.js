const http = require('http');

const server = http.createServer((req, res) => {
      
    if(req.url === '/events'){

        //SSE logic
        res.writeHead(200,{
            'Content-Type': 'text/event-stream', //tell the browser to expect event stream
            'Connection': 'keep-alive',  //keep the connection open
            'Cache-Control': 'no-cache' //disable caching
        });
         
         res.write(`data: ${JSON.stringify({ message: "SSE connection established" })}\n\n`);

             const interval = setInterval(() => {
            res.write(`data: ${JSON.stringify({
                message: "sse live updates ",
                time: new Date().toLocaleTimeString()
            })}\n\n`);
            }, 2000);

            req.on('close', () => {
                clearInterval(interval);
                console.log('Client disconnected')
            });
    }
    else {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Server is running');
  }
    
});

server.listen(3000, () => {
  console.log('SSE Server running on port 3000');
  });