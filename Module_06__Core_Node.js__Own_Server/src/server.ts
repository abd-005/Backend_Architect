import {
  createServer,
  Server,
  type IncomingMessage,
  type ServerResponse,
} from "http";
import routeHandler from "./routers/route";

const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    // console.log(">>> REQ: ",req)
    // console.log(">>> RES: ",res)

    // console.log(url);
    // console.log(method);

    routeHandler(req, res);
  },
);

server.listen(4000, () => {
  console.log(`Server is not sleeping...`);
});
