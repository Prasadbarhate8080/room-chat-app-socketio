import express from "express"
import { createServer } from 'node:http'
import { Server } from "socket.io";
import cors from "cors"

const app = express();
console.log(typeof app)
const server = createServer(app);

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

const io = new Server(server,{
    cors:"*"
});

app.get('/', (req, res) => {
  res.send('<h1>Hello world</h1>');
});
let ROOM = 'group'
console.log(io)

io.on('connection', async (socket) => {
  console.log('a user connected',socket.id);
  socket.on("joinRoom",async (userName) => {
    console.log(`${userName} is joining the group`);
    await socket.join(ROOM)
    io.to(ROOM).emit("roomNotice",`${userName }`)
  })
  socket.on("chatMessage",(msg) => {
    io.to(ROOM).emit("chatMessage",msg)
  })
});

server.listen(4600, () => {
  console.log('server running at http://localhost:4600');
});