import fs from "fs";
import path from "path";
import { bodyParser } from "../utils/parseBody";
import type { IProduct } from "../types/product";

const filePath = path.join(process.cwd(), "/src/database/db.json");

export const productService = () => {
  const result = fs.readFileSync(filePath, "utf-8");
  // return result;
  return JSON.parse(result);
};

export const createProduct = (payload: IProduct) => {
  fs.writeFileSync(filePath, JSON.stringify(payload));
};
