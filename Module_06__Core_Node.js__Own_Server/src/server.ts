import {
  createServer,
  Server,
  type IncomingMessage,
  type ServerResponse,
} from "http";

const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    console.log(">>> REQ: ",req)
    console.log(">>> RES: ",res)
  },
);

server.listen(5001, () => {
  console.log(`Server is no sleeping...`);
});
