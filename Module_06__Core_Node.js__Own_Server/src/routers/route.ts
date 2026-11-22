import type { IncomingMessage, ServerResponse } from "http";
import productController from "../controllers/product.controller";

const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url; // "/" "/product"
  const method = req.method; // "GET", "POST"

  if (url === "/" && method === "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "This is root route!!" }));
  } else if (url?.startsWith("/products")) {
    //  GET, PATCH, PUT
    productController(req, res);
  } else {
    res.writeHead(400, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "This route is not defined!!" }));
  }
};

export default routeHandler;
