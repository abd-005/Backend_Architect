import {
  createServer,
  Server,
  type IncomingMessage,
  type ServerResponse,
} from "http";
import routeHandler from "./routers/route";
import config from "./config";

const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    // console.log(">>> REQ: ",req)
    // console.log(">>> RES: ",res)

    // console.log(url);
    // console.log(method);

    routeHandler(req, res);
  },
);

server.listen(config.port, () => {
  console.log(`The Server is not sleeping at port: ${config.port}`);
});
