import {
  createServer,
  Server,
  type IncomingMessage,
  type ServerResponse,
} from "http";

const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    // console.log(">>> REQ: ",req)
    // console.log(">>> RES: ",res)

    const url = req.url; // "/" "/product"
    const method = req.method; // "GET", "POST"

    // console.log(url);
    // console.log(method);

    if (url === "/" && method === "GET") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "This is root route!!" }));
    } else if (url?.startsWith("/products")) {
      res.writeHead(200, { "content-type" : "application/json" });
      res.end(JSON.stringify({ message: "This is products route!!" }));
    }
     else {
      res.writeHead(400, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "This route is not defined!!" }));
    }
  },
);

server.listen(5001, () => {
  console.log(`Server is no sleeping...`);
});
