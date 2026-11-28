import type { Request, Response } from "express";
import { userService } from "./user.service";

const postUser = async(req: Request, res: Response) => {
    try {
      // const payload = req.body;
            
      const result = await userService.postUserToDB(req.body);
  
      res.status(201).json({
        success: true,
        message: "You posted successfully",
        data: result.rows[0],
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error?.message, // "Server is fall in love with an error!"
        data: error,
      });
    }

  
}

const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUsersFromDB();

    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      data: error,
    });
  }
};

export const userController = {
  postUser,
  getAllUsers,
};
