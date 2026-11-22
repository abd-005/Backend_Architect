import type { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../services/product.service";
import type { IProduct } from "../types/product";
import { bodyParser } from "../utils/parseBody";

const productController = async (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;

  const urlParams = url?.split("/");

  const id =
    urlParams && urlParams[1] === "products" ? Number(urlParams[2]) : null;

  //*   GET All Products
  if (url === "/products" && method === "GET") {
    const products = productService();

    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Unfortunately products found!! :(",
        data: products,
      }),
    );
  }

  //*   GET Single Product
  else if (method === "GET" && id !== null) {
    const products = productService();

    const product = products.find((p: IProduct) => p.id === id);

    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Unfortunately product found!! :(",
        data: product,
      }),
    );
  }

  //*   POST Product
  else if (method === "POST" && url === "/products") {
    const body = await bodyParser(req);
    // console.log(body)
    const newProduct = {
      id: Date.now(),
      ...body,
    };

    const products = productService(); // [{}, {}]
    products.push(newProduct); // [{}, {}, {new}]

    createProduct(products);

    res.writeHead(201, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Damn! You've posted a product!! :')",
        data: newProduct,
      }),
    );
  }

  //* PUT product
  else if(method === "PUT" && id !== null){
    const body = await bodyParser(req);
    const products = productService();

    const index = products.findIndex((p: IProduct) => p.id === id);

    if(index < 0){
        res.writeHead(400, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            message: "Sad! product not found!! :(",
          }),
        );
    }
    
    products[index] = [{id: products[index].id, ...body}]

    createProduct(products)

    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Yey! product successfully updated!! :(",
        data: products[index],
      }),
    );
  }

  //* DELETE product
  else if(method === "DELETE" && id !== null){
    const products = productService();

    const index = products.findIndex((p: IProduct) => p.id === id);

    if(index < 0){
        res.writeHead(400, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            message: "Sad! product not found!! :(",
          }),
        );
    }
    
    products.splice(index, 1);

    createProduct(products)

    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Huh! you deleted a product!! :(",
      }),
    );
  }

};

export default productController;
