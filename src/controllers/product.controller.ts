import type { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../services/product.service";
import type { IProduct } from "../types/product";
import { bodyParser } from "../utils/parseBody";
import { sendResponse } from "../utils/sendResponse";

const productController = async (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;

  const urlParams = url?.split("/");

  const id =
    urlParams && urlParams[1] === "products" ? Number(urlParams[2]) : null;

  //*   GET All Products
  if (url === "/products" && method === "GET") {
    try {
      const products = productService();
      return sendResponse(
        res,
        true,
        200,
        "Fortunately, all products retrieved successfully!! :)",
        products,
      );
    } catch (error) {
      return sendResponse(
        res,
        false,
        500,
        "Unfortunately, the server fell in love with an issue! :(",
      );
    }
  }

  //*   GET Single Product
  else if (method === "GET" && id !== null) {
    try {
      const products = productService();

      const product = products.find((p: IProduct) => p.id === id);

      if (!product) {
        return sendResponse(
          res,
          false,
          400,
          "Unfortunately, your beloved product didn't join the server!! :(",
        );
      }
      return sendResponse(
        res,
        true,
        200,
        "Fortunately, your product retrieved successfully!! :)",
        product,
      );
    } catch (error) {
      return sendResponse(
        res,
        false,
        500,
        "Unfortunately, the server fell in love with an issue!! :(",
      );
    }
  }

  //*   POST Product
  else if (method === "POST" && url === "/products") {
    try {
      const body = await bodyParser(req);

      const newProduct = {
        id: Date.now(),
        ...body,
      };

      const products = productService(); // [{}, {}, ...]
      products.push(newProduct); // [{}, {}, ..., {new}]

      createProduct(products);

      return sendResponse(
        res,
        true,
        201,
        "Damn! You've posted a product!! :')",
        newProduct,
      );
    } catch (error) {
      return sendResponse(
        res,
        false,
        500,
        "Unfortunately, the server fell in love with an issue!! :(",
      );
    }
  }

  //* PUT product
  else if (method === "PUT" && id !== null) {
    try {
      const body = await bodyParser(req);
      const products = productService();

      const index = products.findIndex((p: IProduct) => p.id === id);

      if (index < 0) {
        return sendResponse(
          res,
          false,
          400,
          "Unfortunately, your beloved product didn't join the server!! :(",
        );
      }

      products[index] = { id: products[index].id, ...body };

      createProduct(products);

      return sendResponse(
        res,
        true,
        200,
        "Yey! product successfully updated!! :D",
        products[index],
      );
    } catch (error) {
      return sendResponse(
        res,
        false,
        500,
        "Unfortunately, the server fell in love with an issue!! :(",
      );
    }
  }

  //* DELETE product
  else if (method === "DELETE" && id !== null) {
    try {
      const products = productService();

      const index = products.findIndex((p: IProduct) => p.id === id);

      if (index < 0) {
        return sendResponse(
          res,
          false,
          400,
          "Unfortunately, your beloved product didn't join the server!! :(",
        );
      }

      products.splice(index, 1);

      createProduct(products);

      return sendResponse(res, true, 200, "Hey! you deleted a product!! :|");
    } catch (error) {
      return sendResponse(
        res,
        false,
        500,
        "Unfortunately, the server fell in love with an issue!! :(",
      );
    }
  }
};

export default productController;
