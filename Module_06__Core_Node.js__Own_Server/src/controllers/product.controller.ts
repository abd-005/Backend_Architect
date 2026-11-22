import type { IncomingMessage, ServerResponse } from "http";
import { productService } from "../services/product.service";

const productController = (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;

  if (url === "/products" && method === "GET") {
    // const products = [
    //   {
    //     "id": 1,
    //     "name": "Headphone S321",
    //     "price": 200,
    //   },
    //   {
    //     "id": 2,
    //     "name": "Headphone g22",
    //     "price": 350,
    //   },
    // ];

    const products = productService()

    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Unfortunately products found!! :(",
        data: products,
      }),
    );
  }
};

export default productController;
