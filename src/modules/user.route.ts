import { Router, type Request, type Response } from "express";
import { pool } from "../db";
import { userController } from "./user.controller";

const router = Router();

router.get("/", userController.getAllUsers);

export const userRoute: Router = router;
