import { User } from "interface/userInterface.ts";
import {
  createUserService,
  getUsersByIdService,
  getUsersService,
} from "../services/userService.ts";
import express from "express";

export const getUser = (req: express.Request, res: express.Response) => {
  try {
    const users = getUsersService();
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch users." });
  }
};

export const getUserById = (req: express.Request, res: express.Response) => {
  try {
    const user = getUsersByIdService(Number(req.params.userId));
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch users." });
  }
};

export const createUser = (req: express.Request, res: express.Response) => {
  try {
    const userData = req.body as User;
    const reqData: any[] = ["id", "name", "age", "company", "position"];
    reqData.forEach((element) => {
      if (!(element in reqData)) {
        return res
          .status(400)
          .json({ error: `Missing required field: ${element}` });
      }
    });
    const user = createUserService(userData);
    return res.status(201).json({ user: "User Created Successfully" });
  } catch (error) {
    console.error("Error creating users:", error);
    return res.status(500).json({ error: "Failed to create users." });
  }
};
