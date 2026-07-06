const { Server } = require('@hocuspocus/server');

const server = new Server({
  port: process.env.PORT || 1234,
});

server.listen().then(() => {
  console.log(`Hocuspocus Yjs Server running on ws://localhost:1234`);
}).catch(console.error);
